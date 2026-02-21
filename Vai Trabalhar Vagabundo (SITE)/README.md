# 🚀 VAI TRABALHAR VAGABUNDO - Deploy Completo

## ✅ Mercado Pago JÁ CONFIGURADO!

Seu Access Token já está no código. Tudo pronto para subir!

---

## 📦 ESTRUTURA DO PROJETO

```
vai-trabalhar-vagabundo/
├── public/
│   └── index.html          ← Site frontend (vai-trabalhar-vagabundo.html)
├── server.js               ← Backend Node.js com Mercado Pago
├── package.json            ← Dependências
└── README.md              ← Este arquivo
```

---

## 🌐 OPÇÃO 1: RAILWAY (RECOMENDADO - GRÁTIS)

### Passo a Passo:

1. **Criar conta no Railway**
   - Acesse: https://railway.app
   - Clique em "Start a New Project"
   - Faça login com GitHub (ou crie conta)

2. **Preparar os arquivos**
   - Crie uma pasta: `vai-trabalhar-vagabundo`
   - Dentro dela, crie a pasta `public`
   - Coloque o arquivo `vai-trabalhar-vagabundo.html` dentro de `public/` e **renomeie para `index.html`**
   - Coloque `server.js` e `package.json` na raiz

3. **Subir no GitHub** (Railway precisa disso)
   - Crie um repositório novo no GitHub
   - Faça upload dos arquivos OU use Git:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin SEU_REPOSITORIO_GITHUB
   git push -u origin main
   ```

4. **Deploy no Railway**
   - No Railway, clique em "Deploy from GitHub repo"
   - Escolha seu repositório
   - Railway vai detectar Node.js automaticamente
   - Aguarde o deploy (2-3 minutos)
   - Pegue a URL gerada (algo como: `vai-trabalhar-vagabundo.up.railway.app`)

5. **Configurar Webhook no Mercado Pago**
   - Acesse: https://www.mercadopago.com.br/developers/panel/app
   - Vá em "Webhooks"
   - Adicione: `https://SEU-DOMINIO.railway.app/api/webhook`
   - Selecione evento: "Payments"
   - Salve

6. **Atualizar URL da API no frontend**
   - Abra o `index.html` (que estava como vai-trabalhar-vagabundo.html)
   - Procure por: `const API_URL = 'http://localhost:3000';`
   - Troque por: `const API_URL = 'https://SEU-DOMINIO.railway.app';`
   - Faça commit e push novamente

7. **PRONTO!** 🎉
   - Acesse: `https://SEU-DOMINIO.railway.app`
   - Teste o pagamento

---

## 🌐 OPÇÃO 2: VERCEL (Frontend) + Railway (Backend)

### Frontend na Vercel:

1. Acesse: https://vercel.com
2. Faça login com GitHub
3. "Add New Project" → "Import Git Repository"
4. Crie um repo só com o arquivo `vai-trabalhar-vagabundo.html` renomeado para `index.html`
5. Deploy automático
6. Pegue a URL (ex: `vai-trabalhar-vagabundo.vercel.app`)

### Backend no Railway:

1. Siga os passos da Opção 1 acima
2. Coloque só `server.js`, `package.json` e a pasta `public` vazia
3. Atualize o `API_URL` no frontend da Vercel com a URL do Railway

---

## 🖥️ OPÇÃO 3: TESTAR LOCALMENTE PRIMEIRO

```bash
# 1. Instalar dependências
npm install

# 2. Rodar o servidor
node server.js

# 3. Acessar no navegador
http://localhost:3000
```

**Atenção:** Localmente o pagamento PIX funciona, mas a verificação automática só funciona depois que configurar o webhook com URL pública.

---

## 🔧 CONFIGURAÇÕES IMPORTANTES

### Variáveis de Ambiente (se quiser proteger o token):

No Railway:
1. Vá em "Variables"
2. Adicione: `ACCESS_TOKEN` = seu token
3. No `server.js`, troque:
   ```javascript
   const ACCESS_TOKEN = process.env.ACCESS_TOKEN || 'SEU_TOKEN_AQUI';
   ```

---

## ✅ CHECKLIST FINAL

- [ ] Token do Mercado Pago configurado
- [ ] Arquivos organizados (public/index.html, server.js, package.json)
- [ ] Deploy feito (Railway, Vercel, ou outro)
- [ ] URL pública funcionando
- [ ] Webhook configurado no Mercado Pago
- [ ] API_URL atualizada no frontend com a URL de produção
- [ ] Teste de pagamento realizado

---

## 📞 SUPORTE

Se der algum erro:
1. Verifique os logs no Railway/Vercel
2. Confirme que o webhook está configurado corretamente
3. Teste o pagamento em modo sandbox primeiro
4. Verifique se o token do MP está correto

---

## 💰 COMO FUNCIONA

1. Cliente preenche o quiz
2. Clica em "Baixar Currículo"
3. Backend gera PIX no Mercado Pago
4. QR Code aparece na tela
5. Cliente paga
6. Mercado Pago notifica o webhook automaticamente
7. Sistema libera o download do PDF
8. Cliente baixa o currículo

**Confirmação automática em 2-5 segundos após o pagamento!** ⚡

---

Criado por: Felipe Albuquerque
App: Vai Trabalhar Vagabundo
