// Configuração das Notas de Atualização do Menu
// Atualize este arquivo sempre que houver uma nova versão

const updateConfig = {
  // Data da última atualização
  lastUpdate: "15 de Janeiro de 2025",
  
  // Versão atual
  version: "v2.1.0",
  
  // Notas de atualização
  updates: [
    {
      type: "added",
      description: "Novo sistema de teleporte avançado"
    },
    {
      type: "added", 
      description: "Menu de veículos com 500+ opções"
    },
    {
      type: "added",
      description: "Sistema de ESP para jogadores"
    },
    {
      type: "improved",
      description: "Performance do menu otimizada em 40%"
    },
    {
      type: "improved",
      description: "Interface mais responsiva"
    },
    {
      type: "fixed",
      description: "Bug de crash ao usar godmode"
    },
    {
      type: "fixed",
      description: "Problema com detecção de anticheat"
    },
    {
      type: "removed",
      description: "Função de noclip instável"
    }
  ]
};

// Função para obter as atualizações
function getUpdates() {
  return updateConfig;
}

// Função para obter a data da última atualização
function getLastUpdateDate() {
  return updateConfig.lastUpdate;
}

// Função para obter a versão
function getVersion() {
  return updateConfig.version;
}
