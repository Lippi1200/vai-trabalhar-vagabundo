// ============================================================
//  VAI TRABALHAR VAGABUNDO — Backend Node.js
//  Mercado Pago PIX Integration
// ============================================================
//
//  COMO INSTALAR E RODAR:
//
//  1. Instale Node.js: https://nodejs.org
//  2. Crie uma pasta: mkdir vtv-backend && cd vtv-backend
//  3. Copie este arquivo como "server.js"
//  4. Rode: npm install express mercadopago cors
//  5. Edite o ACCESS_TOKEN abaixo com sua chave do MP
//  6. Rode: node server.js
//  7. Acesse http://localhost:3000
//
// ============================================================

const express    = require('express');
const cors       = require('cors');
const { MercadoPagoConfig, Payment, MerchantOrder } = require('mercadopago');
const path       = require('path');
const crypto     = require('crypto');

const app = express();
app.use(express.json());
app.use(cors());

// ── CONFIGURAÇÃO MERCADO PAGO ──────────────────────────────
//  ⚠️  COLE SEU ACCESS TOKEN AQUI
//  Obtenha em: https://www.mercadopago.com.br/developers/panel/app
//  Use o token de PRODUÇÃO para cobrar de verdade
//  Use o token de TESTE para testar sem cobrar
const ACCESS_TOKEN = 'APP_USR-942085672680536-022006-8cb202ea389a42814c2f03323f5faa20-3214688439';

const client = new MercadoPagoConfig({
    accessToken: ACCESS_TOKEN,
    options: { timeout: 5000 }
});

const payment = new Payment(client);

// ── PAGAMENTOS AGUARDANDO CONFIRMAÇÃO ──────────────────────
const pendingPayments = new Map();   // paymentId → { status, userData, createdAt }

// ── SERVIR O FRONTEND ──────────────────────────────────────
app.use(express.static(path.join(__dirname, 'public')));

// ── CRIAR PAGAMENTO PIX ────────────────────────────────────
//  POST /api/criar-pix
//  Body: { nome, email }
//  Retorna: { qr_code, qr_code_base64, payment_id, ticket_url }
app.post('/api/criar-pix', async (req, res) => {
    const { nome, email } = req.body;

    if (!nome || !email) {
        return res.status(400).json({ erro: 'Nome e e-mail são obrigatórios.' });
    }

    try {
        const result = await payment.create({
            body: {
                transaction_amount: 20.00,
                description: 'Curriculo Profissional - Vai Trabalhar Vagabundo',
                payment_method_id: 'pix',
                payer: {
                    email: email,
                    first_name: nome.split(' ')[0],
                    last_name: nome.split(' ').slice(1).join(' ') || 'Cliente',
                },
                notification_url: 'https://SEU-DOMINIO.com/api/webhook',  // ← troque pelo seu domínio
            },
            requestOptions: {
                idempotencyKey: crypto.randomUUID(),
            }
        });

        const payId = result.id.toString();

        // Guarda no mapa para verificar depois
        pendingPayments.set(payId, {
            status: result.status,
            email: email,
            nome: nome,
            createdAt: Date.now(),
        });

        console.log(`[PIX] Criado payment_id=${payId} para ${email}`);

        return res.json({
            payment_id:      payId,
            qr_code:         result.point_of_interaction?.transaction_data?.qr_code,
            qr_code_base64:  result.point_of_interaction?.transaction_data?.qr_code_base64,
            ticket_url:      result.point_of_interaction?.transaction_data?.ticket_url,
            status:          result.status,
        });

    } catch (err) {
        console.error('[PIX] Erro ao criar pagamento:', err);
        return res.status(500).json({ erro: 'Falha ao criar pagamento. Tente novamente.' });
    }
});

// ── VERIFICAR STATUS DO PAGAMENTO ──────────────────────────
//  GET /api/status/:paymentId
//  Retorna: { status, aprovado }
//  status possíveis: "pending" | "approved" | "rejected" | "cancelled"
app.get('/api/status/:paymentId', async (req, res) => {
    const { paymentId } = req.params;

    try {
        const result = await payment.get({ id: paymentId });
        const status = result.status;

        // Atualiza o mapa
        if (pendingPayments.has(paymentId)) {
            pendingPayments.get(paymentId).status = status;
        }

        console.log(`[STATUS] payment_id=${paymentId} → ${status}`);

        return res.json({
            status:   status,
            aprovado: status === 'approved',
        });

    } catch (err) {
        console.error('[STATUS] Erro ao consultar pagamento:', err);
        return res.status(500).json({ erro: 'Falha ao verificar pagamento.' });
    }
});

// ── WEBHOOK MERCADO PAGO ────────────────────────────────────
//  POST /api/webhook
//  O MP chama esta rota automaticamente quando o pagamento é pago
//  Configure a URL de notificação no painel do MP
app.post('/api/webhook', async (req, res) => {
    const { type, data } = req.body;

    if (type === 'payment') {
        try {
            const result = await payment.get({ id: data.id });
            const payId  = data.id.toString();
            const status = result.status;

            if (pendingPayments.has(payId)) {
                pendingPayments.get(payId).status = status;
            }

            console.log(`[WEBHOOK] payment_id=${payId} status=${status}`);

            if (status === 'approved') {
                console.log(`[WEBHOOK] ✅ Pagamento APROVADO! payment_id=${payId}`);
                // Aqui você pode enviar e-mail, liberar acesso, etc.
            }
        } catch (err) {
            console.error('[WEBHOOK] Erro:', err);
        }
    }

    return res.sendStatus(200);
});

// ── LISTAR PAGAMENTOS (admin) ───────────────────────────────
//  GET /api/admin/pagamentos
app.get('/api/admin/pagamentos', (req, res) => {
    const list = Array.from(pendingPayments.entries()).map(([id, v]) => ({
        payment_id: id,
        ...v,
        idade_min: Math.floor((Date.now() - v.createdAt) / 60000),
    }));
    return res.json(list);
});

// ── INICIAR SERVIDOR ───────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log('');
    console.log('╔══════════════════════════════════════════════╗');
    console.log('║   VAI TRABALHAR VAGABUNDO — Backend ativo    ║');
    console.log(`║   http://localhost:${PORT}                        ║`);
    console.log('╚══════════════════════════════════════════════╝');
    console.log('');
    if (ACCESS_TOKEN.includes('COLE_SEU')) {
        console.warn('⚠️  ATENÇÃO: Configure seu ACCESS_TOKEN do Mercado Pago!');
        console.warn('   Acesse: https://www.mercadopago.com.br/developers/panel/app');
    } else {
        console.log('✅ Mercado Pago configurado.');
    }
});
