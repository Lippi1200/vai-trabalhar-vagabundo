#!/bin/bash

echo "🚀 VAI TRABALHAR VAGABUNDO - Setup Rápido"
echo "=========================================="
echo ""

# Verifica se tem Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não encontrado!"
    echo "Instale em: https://nodejs.org"
    exit 1
fi

echo "✅ Node.js detectado: $(node --version)"
echo ""

# Instala dependências
echo "📦 Instalando dependências..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependências instaladas!"
    echo ""
    echo "🎉 TUDO PRONTO!"
    echo ""
    echo "Para rodar localmente:"
    echo "  node server.js"
    echo ""
    echo "Depois acesse: http://localhost:3000"
    echo ""
    echo "Para fazer deploy no Railway:"
    echo "  1. Crie conta em: https://railway.app"
    echo "  2. Faça upload deste projeto"
    echo "  3. Configure o webhook do Mercado Pago"
    echo ""
else
    echo "❌ Erro ao instalar dependências"
    exit 1
fi
