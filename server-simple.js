const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Usuários em memória (simples para teste)
const users = [
  {
    id: 1,
    username: 'admin',
    email: 'admin@scarlet.com',
    password: 'admin123',
    licenseKey: 'SCARLET-ADMIN-2024',
    isActive: true
  },
  {
    id: 2,
    username: 'teste',
    email: 'teste@scarlet.com', 
    password: 'teste123',
    licenseKey: 'SCARLET-TESTE-2024',
    isActive: true
  }
];

// Função para encontrar usuário
function findUser(identifier, password) {
  return users.find(user => 
    user.isActive && 
    (user.email === identifier || user.username === identifier || user.licenseKey === identifier) &&
    user.password === password
  );
}

// Rota de login simplificada
app.post('/api/login', (req, res) => {
  try {
    const { identifier, password } = req.body;

    console.log('🔐 Tentativa de login:', { identifier });

    if (!identifier || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email/Username/License Key e senha são obrigatórios' 
      });
    }

    const user = findUser(identifier, password);
    
    if (user) {
      console.log('✅ Login bem-sucedido:', user.username);
      
      res.json({ 
        success: true, 
        message: 'Login realizado com sucesso!',
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          licenseKey: user.licenseKey
        }
      });
    } else {
      console.log('❌ Login falhou para:', identifier);
      res.status(401).json({ 
        success: false, 
        message: 'Credenciais inválidas. Verifique email/username/license key e senha.' 
      });
    }

  } catch (error) {
    console.error('❌ Erro no login:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erro interno do servidor' 
    });
  }
});

// Rota para verificar se usuário está logado
app.get('/api/check-login', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Sistema funcionando' 
  });
});

// Rota principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor Scarlet rodando na porta ${PORT}`);
  console.log(`📱 Acesse: http://localhost:${PORT}`);
  console.log(`🔐 Sistema de login simplificado ativo`);
  console.log(`\n👤 Usuários de teste:`);
  console.log(`   Email: admin@scarlet.com | Senha: admin123`);
  console.log(`   Username: admin | Senha: admin123`);
  console.log(`   License Key: SCARLET-ADMIN-2024 | Senha: admin123`);
  console.log(`\n   Email: teste@scarlet.com | Senha: teste123`);
  console.log(`   Username: teste | Senha: teste123`);
  console.log(`   License Key: SCARLET-TESTE-2024 | Senha: teste123`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Encerrando servidor...');
  process.exit(0);
});
