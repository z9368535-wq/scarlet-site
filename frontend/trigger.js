// Gerador de Trigger - Scarlet
class TriggerGenerator {
  constructor() {
    this.init();
  }
  
  init() {
    this.initAdvancedToggle();
    this.initFormValidation();
  }
  
  initAdvancedToggle() {
    const checkbox = document.getElementById('advancedTrigger');
    const advancedOptions = document.getElementById('advancedOptions');
    
    if (checkbox && advancedOptions) {
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
          advancedOptions.style.display = 'block';
          advancedOptions.style.animation = 'slideDown 0.3s ease-out';
        } else {
          advancedOptions.style.animation = 'slideUp 0.3s ease-out';
          setTimeout(() => {
            advancedOptions.style.display = 'none';
          }, 300);
        }
      });
    }
  }
  
  initFormValidation() {
    const inputs = document.querySelectorAll('.form-input');
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        this.validateForm();
      });
    });
  }
  
  validateForm() {
    const cityName = document.getElementById('cityName').value.trim();
    const param1 = document.getElementById('param1').value.trim();
    const param2 = document.getElementById('param2').value.trim();
    const advancedTrigger = document.getElementById('advancedTrigger').checked;
    
    let isValid = cityName && param1 && param2;
    
    if (advancedTrigger) {
      const repetitions = document.getElementById('repetitions').value.trim();
      const interval = document.getElementById('interval').value.trim();
      isValid = isValid && repetitions && interval;
    }
    
    const createBtn = document.getElementById('createTrigger');
    if (createBtn) {
      createBtn.disabled = !isValid;
      createBtn.style.opacity = isValid ? '1' : '0.5';
    }
  }
  
  createTrigger() {
    console.log('createTrigger da classe chamada');
    const cityName = document.getElementById('cityName').value.trim();
    const param1 = document.getElementById('param1').value.trim();
    const param2 = document.getElementById('param2').value.trim();
    const advancedTrigger = document.getElementById('advancedTrigger').checked;
    
    console.log('Valores:', { cityName, param1, param2, advancedTrigger });
    
    if (!cityName || !param1 || !param2) {
      console.log('Campos obrigatórios não preenchidos');
      this.showNotification('Preencha todos os campos obrigatórios!', 'error');
      return;
    }
    
    if (advancedTrigger) {
      const repetitions = document.getElementById('repetitions').value.trim();
      const interval = document.getElementById('interval').value.trim();
      
      if (!repetitions || !interval) {
        console.log('Campos avançados não preenchidos');
        this.showNotification('Preencha os campos de trigger avançada!', 'error');
        return;
      }
      
      console.log('Gerando trigger avançado');
      this.generateAdvancedTrigger(cityName, param1, param2, repetitions, interval);
    } else {
      console.log('Gerando trigger básico');
      this.generateBasicTrigger(cityName, param1, param2);
    }
  }
  
  generateBasicTrigger(cityName, param1, param2) {
    console.log('generateBasicTrigger chamada');
    const code = `Citizen.CreateThread(function()
    local c = json.decode('${param2}')
    TriggerServerEvent('${param1}', table.unpack(c))
end)`;
    
    console.log('Código gerado:', code);
    this.displayResult(code);
    this.showNotification('Trigger básico gerado com sucesso!', 'success');
  }
  
  generateAdvancedTrigger(cityName, param1, param2, repetitions, interval) {
    const code = `Citizen.CreateThread(function()
    for i = 1, ${repetitions} do
        local c = json.decode('${param2}')
        TriggerServerEvent('${param1}', table.unpack(c))
        Wait(${interval})
    end
end)`;
    
    this.displayResult(code);
    this.showNotification('Trigger avançado gerado com sucesso!', 'success');
  }
  
  displayResult(code) {
    console.log('displayResult chamada com código:', code);
    const resultContainer = document.getElementById('triggerResult');
    const codeBlock = document.getElementById('generatedCode');
    
    console.log('Elementos encontrados:', { resultContainer, codeBlock });
    
    if (resultContainer && codeBlock) {
      codeBlock.textContent = code;
      resultContainer.style.animation = 'slideInUp 0.5s ease-out';
      console.log('Código exibido no elemento');
    } else {
      console.log('Elementos não encontrados');
    }
  }
  
  showNotification(message, type) {
    const notification = document.getElementById('notification');
    const icon = notification.querySelector('.notification-icon');
    const text = notification.querySelector('.notification-text');
    
    if (notification && icon && text) {
      // Definir ícone e cor baseado no tipo
      if (type === 'success') {
        icon.className = 'notification-icon fas fa-check-circle';
        notification.style.background = 'linear-gradient(45deg, #00ff00, #00cc00)';
      } else {
        icon.className = 'notification-icon fas fa-exclamation-circle';
        notification.style.background = 'linear-gradient(45deg, #ff0000, #cc0000)';
      }
      
      text.textContent = message;
      notification.style.display = 'block';
      notification.style.animation = 'slideInDown 0.3s ease-out';
      
      setTimeout(() => {
        notification.style.animation = 'slideOutUp 0.3s ease-out';
        setTimeout(() => {
          notification.style.display = 'none';
        }, 300);
      }, 3000);
    }
  }
}


// Instância global do gerador
let triggerGenerator;

// Função global para criar trigger
function createTrigger() {
  console.log('createTrigger chamada');
  if (triggerGenerator) {
    console.log('triggerGenerator existe, chamando createTrigger');
    triggerGenerator.createTrigger();
  } else {
    console.log('triggerGenerator não existe');
  }
}

// Função global para copiar trigger
function copyTrigger() {
  const codeBlock = document.getElementById('generatedCode');
  if (codeBlock) {
    const text = codeBlock.textContent;
    
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        // Mostrar feedback visual
        const copyBtn = document.querySelector('.copy-btn');
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Copiado!';
        copyBtn.style.background = '#00ff00';
        
        setTimeout(() => {
          copyBtn.innerHTML = originalText;
          copyBtn.style.background = '';
        }, 2000);
      });
    } else {
      // Fallback para navegadores mais antigos
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      
      alert('Trigger copiado para a área de transferência!');
    }
  }
}

// Inicializar quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
  triggerGenerator = new TriggerGenerator();
});
