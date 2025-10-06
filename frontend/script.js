// ===== SCARLET - ELITE SECURITY SOLUTIONS =====
// Sistema de Partículas Avançado
class ScarletParticleSystem {
  constructor() {
    this.canvas = document.getElementById('particles-canvas');
    if (!this.canvas) return;
    
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.particleCount = 60;
    this.mouse = { x: 0, y: 0 };
    this.time = 0;
    
    this.init();
    this.animate();
    this.handleResize();
    this.handleMouseMove();
  }
  
  init() {
    this.resizeCanvas();
    this.createParticles();
  }
  
  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  
  createParticles() {
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        size: Math.random() * 4 + 1,
        baseSize: Math.random() * 4 + 1,
        opacity: Math.random() * 0.6 + 0.2,
        color: this.getScarletColor(),
        pulseSpeed: Math.random() * 0.03 + 0.01,
        pulsePhase: Math.random() * Math.PI * 2,
        energy: Math.random() * 0.5 + 0.5,
        trail: []
      });
    }
  }
  
  getScarletColor() {
    const scarletColors = [
      '#ff1e1e', '#ff0000', '#cc0000', '#ff3333', 
      '#ff6666', '#ff4d4d', '#ff1a1a', '#ff0d0d'
    ];
    return scarletColors[Math.floor(Math.random() * scarletColors.length)];
  }
  
  updateParticles() {
    this.time += 0.01;
    
    this.particles.forEach(particle => {
      // Efeito de pulsação avançado
      particle.pulsePhase += particle.pulseSpeed;
      particle.size = particle.baseSize + Math.sin(particle.pulsePhase) * 0.8;
      
      // Interação com o mouse
      const dx = this.mouse.x - particle.x;
      const dy = this.mouse.y - particle.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < 120) {
        const force = (120 - distance) / 120;
        particle.vx -= (dx / distance) * force * 0.02;
        particle.vy -= (dy / distance) * force * 0.02;
      }
      
      // Movimento com energia
      particle.x += particle.vx * particle.energy;
      particle.y += particle.vy * particle.energy;
      
      // Aplicar atrito
      particle.vx *= 0.98;
      particle.vy *= 0.98;
      
      // Bounce off edges com energia
      if (particle.x < 0 || particle.x > this.canvas.width) {
        particle.vx *= -1;
        particle.energy *= 0.9;
      }
      if (particle.y < 0 || particle.y > this.canvas.height) {
        particle.vy *= -1;
        particle.energy *= 0.9;
      }
      
      // Keep particles in bounds
      particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
      particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));
      
      // Trail effect
      particle.trail.push({ x: particle.x, y: particle.y, opacity: particle.opacity });
      if (particle.trail.length > 8) {
        particle.trail.shift();
      }
    });
  }
  
  drawParticles() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Draw particle trails
    this.particles.forEach(particle => {
      particle.trail.forEach((point, index) => {
        this.ctx.save();
        this.ctx.globalAlpha = point.opacity * (index / particle.trail.length) * 0.3;
        this.ctx.fillStyle = particle.color;
        this.ctx.beginPath();
        this.ctx.arc(point.x, point.y, particle.size * 0.5, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.restore();
      });
    });
    
    // Draw particles with advanced effects
    this.particles.forEach(particle => {
      this.ctx.save();
      
      // Efeito de brilho avançado
      this.ctx.shadowColor = particle.color;
      this.ctx.shadowBlur = 15;
      this.ctx.globalAlpha = particle.opacity;
      this.ctx.fillStyle = particle.color;
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      this.ctx.fill();
      
      // Núcleo brilhante
      this.ctx.shadowBlur = 0;
      this.ctx.globalAlpha = particle.opacity * 1.8;
      this.ctx.fillStyle = '#ffffff';
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.size * 0.3, 0, Math.PI * 2);
      this.ctx.fill();
      
      this.ctx.restore();
    });
    
    // Draw advanced connections
    this.drawAdvancedConnections();
  }
  
  drawAdvancedConnections() {
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 150) {
          this.ctx.save();
          const alpha = (150 - distance) / 150 * 0.3;
          this.ctx.globalAlpha = alpha;
          this.ctx.strokeStyle = '#ff1e1e';
          this.ctx.lineWidth = 1;
          this.ctx.setLineDash([5, 5]);
          this.ctx.beginPath();
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.stroke();
          this.ctx.restore();
        }
      }
    }
  }
  
  animate() {
    this.updateParticles();
    this.drawParticles();
    requestAnimationFrame(() => this.animate());
  }
  
  handleResize() {
    window.addEventListener('resize', () => {
      this.resizeCanvas();
    });
  }
  
  handleMouseMove() {
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
  }
}

// Sistema de Animações Avançadas
class ScarletAnimationSystem {
  constructor() {
    this.init();
  }
  
  init() {
    this.observeElements();
    this.initCodeMatrixAnimation();
    this.initScrollAnimations();
    this.initFloatingElements();
  }
  
  observeElements() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => {
            entry.target.classList.add('animate');
          }, delay);
        }
      });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('[data-animate]').forEach(el => {
      observer.observe(el);
    });
  }
  
  initCodeMatrixAnimation() {
    const codeLines = document.querySelectorAll('.code-line');
    
    // Animar linhas de código sequencialmente
    codeLines.forEach((line, index) => {
      setTimeout(() => {
        line.style.opacity = '1';
        line.style.transform = 'translateX(0)';
      }, index * 200);
    });
    
    // Animar código ofuscado continuamente
    const obfuscatedLines = document.querySelectorAll('.code-line.obfuscated');
    setInterval(() => {
      obfuscatedLines.forEach(line => {
        const originalText = line.textContent;
        const obfuscatedText = this.generateObfuscatedText(originalText);
        line.textContent = obfuscatedText;
        
        setTimeout(() => {
          line.textContent = originalText;
        }, 1000);
      });
    }, 4000);
  }
  
  generateObfuscatedText(text) {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789_';
    return text.split('').map(char => {
      if (char === ' ' || char === '\n' || char === '\t') return char;
      return chars[Math.floor(Math.random() * chars.length)];
    }).join('');
  }
  
  initScrollAnimations() {
    let ticking = false;
    
    const updateScrollAnimations = () => {
      const scrolled = window.pageYOffset;
      const parallax = scrolled * 0.3;
      
      // Efeito parallax no background
      const gridOverlay = document.querySelector('.grid-overlay');
      if (gridOverlay) {
        gridOverlay.style.transform = `translate(${parallax}px, ${parallax}px)`;
      }
      
      // Efeito parallax nas linhas de energia
      const energyLines = document.querySelector('.energy-lines');
      if (energyLines) {
        energyLines.style.transform = `translate(${-parallax}px, ${-parallax}px)`;
      }
      
      ticking = false;
    };
    
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollAnimations);
        ticking = true;
      }
    });
  }
  
  initFloatingElements() {
    // Criar elementos flutuantes dinâmicos
    const floatingContainer = document.querySelector('.floating-elements');
    if (!floatingContainer) return;
    
    for (let i = 0; i < 5; i++) {
      const element = document.createElement('div');
      element.className = 'floating-element';
      element.style.cssText = `
        position: absolute;
        width: ${Math.random() * 6 + 2}px;
        height: ${Math.random() * 6 + 2}px;
        background: #ff1e1e;
        border-radius: 50%;
        box-shadow: 0 0 10px #ff1e1e;
        top: ${Math.random() * 100}%;
        left: ${Math.random() * 100}%;
        animation: float ${Math.random() * 10 + 5}s ease-in-out infinite;
        animation-delay: ${Math.random() * 5}s;
      `;
      floatingContainer.appendChild(element);
    }
  }
}

// Sistema de Interações Avançadas
class ScarletInteractionSystem {
  constructor() {
    this.init();
  }
  
  init() {
    this.initButtonEffects();
    this.initMenuPreviewInteractions();
    this.initHeaderScroll();
    this.initHoverEffects();
    this.initUpdatesSystem();
  }
  
  initButtonEffects() {
    // Efeito de ripple avançado
    document.querySelectorAll('.scarlet-btn').forEach(button => {
      button.addEventListener('click', (e) => {
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          left: ${x}px;
          top: ${y}px;
          background: rgba(255, 30, 30, 0.3);
          border-radius: 50%;
          transform: scale(0);
          animation: ripple-animation 0.6s linear;
          pointer-events: none;
        `;
        
        button.appendChild(ripple);
        
        setTimeout(() => {
          ripple.remove();
        }, 600);
      });
    });
  }
  
  initMenuPreviewInteractions() {
    const menuImage = document.getElementById('menuImage');
    const zoomOverlay = document.getElementById('zoomOverlay');
    
    if (!menuImage || !zoomOverlay) return;
    
    // Efeito de zoom no menu - mais responsivo
    menuImage.addEventListener('mousemove', (e) => {
      const rect = menuImage.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Posicionar a bolinha instantaneamente
      zoomOverlay.style.left = (x - 50) + 'px';
      zoomOverlay.style.top = (y - 50) + 'px';
      zoomOverlay.classList.add('active');
      
      // Efeito de zoom na imagem - mais rápido
      const scale = 1.3;
      const offsetX = (x - rect.width / 2) * (scale - 1);
      const offsetY = (y - rect.height / 2) * (scale - 1);
      
      menuImage.style.transform = `scale(${scale}) translate(${-offsetX}px, ${-offsetY}px)`;
    });
    
    menuImage.addEventListener('mouseleave', () => {
      zoomOverlay.classList.remove('active');
      menuImage.style.transform = 'scale(1) translate(0, 0)';
    });
    
    // Efeito de hover no container
    const previewContainer = document.querySelector('.preview-container');
    if (previewContainer) {
      previewContainer.addEventListener('mouseenter', () => {
        previewContainer.style.transform = 'translateY(-15px) scale(1.02)';
        previewContainer.style.boxShadow = '0 30px 60px rgba(255, 30, 30, 0.3)';
      });
      
      previewContainer.addEventListener('mouseleave', () => {
        previewContainer.style.transform = 'translateY(0) scale(1)';
        previewContainer.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.5)';
      });
    }
  }
  
  initUpdatesSystem() {
    // Carregar notas de atualização
    if (typeof getUpdates === 'function') {
      const updates = getUpdates();
      const updateDate = getLastUpdateDate();
      
      // Atualizar data
      const dateElement = document.getElementById('updateDate');
      if (dateElement) {
        dateElement.textContent = updateDate;
      }
      
      // Carregar lista de atualizações
      const updatesList = document.getElementById('updatesList');
      if (updatesList) {
        updatesList.innerHTML = '';
        
        updates.updates.forEach(update => {
          const updateItem = document.createElement('div');
          updateItem.className = 'update-item';
          
          const icon = document.createElement('div');
          icon.className = `update-icon ${update.type}`;
          
          // Definir ícone baseado no tipo
          switch(update.type) {
            case 'added':
              icon.textContent = '+';
              break;
            case 'improved':
              icon.textContent = '!';
              break;
            case 'fixed':
              icon.textContent = '/';
              break;
            case 'removed':
              icon.textContent = '-';
              break;
          }
          
          const description = document.createElement('div');
          description.className = 'update-description';
          description.textContent = update.description;
          
          updateItem.appendChild(icon);
          updateItem.appendChild(description);
          updatesList.appendChild(updateItem);
        });
      }
    }
  }
  
  initHeaderScroll() {
    const header = document.querySelector('.scarlet-header');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > 100) {
        header.style.background = 'rgba(20, 20, 20, 0.98)';
        header.style.backdropFilter = 'blur(30px)';
        header.style.borderBottom = '1px solid #ff1e1e';
      } else {
        header.style.background = 'rgba(20, 20, 20, 0.95)';
        header.style.backdropFilter = 'blur(20px)';
        header.style.borderBottom = '1px solid #323232';
      }
      
      if (currentScrollY > lastScrollY && currentScrollY > 200) {
        header.style.transform = 'translateY(-100%)';
      } else {
        header.style.transform = 'translateY(0)';
      }
      
      lastScrollY = currentScrollY;
    });
  }
  
  initHoverEffects() {
    // Efeitos de hover nos cards
    const solutionCards = document.querySelectorAll('.solution-card');
    solutionCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-15px) scale(1.02)';
        card.style.borderColor = '#ff1e1e';
        card.style.boxShadow = '0 25px 50px rgba(255, 30, 30, 0.3)';
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
        card.style.borderColor = '#323232';
        card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.5)';
      });
    });
  }
}

// Sistema de Autenticação
class AuthSystem {
  constructor() {
    this.currentUser = null;
    this.token = null;
    this.init();
  }
  
  init() {
    this.loadUserFromStorage();
    this.updateUserInterface();
    this.verifyToken();
  }
  
  loadUserFromStorage() {
    const userData = localStorage.getItem('scarlet_user');
    
    if (userData) {
      this.currentUser = JSON.parse(userData);
    }
  }
  
  saveUserToStorage(user) {
    localStorage.setItem('scarlet_user', JSON.stringify(user));
    this.currentUser = user;
  }
  
  logout() {
    localStorage.removeItem('scarlet_user');
    this.currentUser = null;
    this.updateUserInterface();
  }

  async verifyToken() {
    // Sistema simplificado - apenas verifica se usuário existe no localStorage
    if (!this.currentUser) {
      this.logout();
    }
  }
  
  updateUserInterface() {
    const userName = document.getElementById('userName');
    const userAvatar = document.getElementById('userAvatar');
    const dropdownContent = document.getElementById('dropdownContent');
    
    if (this.currentUser) {
      // Usuário logado
      userName.textContent = this.currentUser.username;
      
      if (this.currentUser.avatar) {
        userAvatar.innerHTML = `<img src="${this.currentUser.avatar}" alt="Avatar">`;
      } else {
        userAvatar.innerHTML = '<i class="fas fa-user"></i>';
      }
      
      // Menu para usuário logado
      dropdownContent.innerHTML = `
        <div class="dropdown-item" onclick="downloadMenu()">
          <i class="fas fa-download"></i>
          <span>Baixar</span>
        </div>
        <div class="dropdown-item" onclick="viewProfile()">
          <i class="fas fa-user"></i>
          <span>Perfil</span>
        </div>
        <div class="dropdown-item" onclick="viewSettings()">
          <i class="fas fa-cog"></i>
          <span>Configurações</span>
        </div>
        <div class="dropdown-divider"></div>
        <div class="dropdown-item" onclick="authSystem.logout()">
          <i class="fas fa-sign-out-alt"></i>
          <span>Sair</span>
        </div>
      `;
    } else {
      // Usuário não logado
      userName.textContent = 'Não Logado';
      userAvatar.innerHTML = '<i class="fas fa-user"></i>';
      
      // Menu para usuário não logado
      dropdownContent.innerHTML = `
        <div class="dropdown-item" onclick="openLogin()">
          <i class="fas fa-sign-in-alt"></i>
          <span>Login</span>
        </div>
      `;
    }
  }
}

// Instância global do sistema de autenticação
const authSystem = new AuthSystem();

// Função para toggle do popup do menu
function toggleMenu() {
  const popup = document.getElementById('menuPopup');
  if (popup) {
    popup.classList.toggle('show');
  }
}

// Função para toggle do dropdown do usuário
function toggleUserDropdown() {
  const dropdown = document.getElementById('dropdownMenu');
  const userBtn = document.querySelector('.user-btn');
  
  if (dropdown) {
    dropdown.classList.toggle('show');
    userBtn.classList.toggle('active');
  }
}

// Fechar popups ao clicar fora
document.addEventListener('click', (e) => {
  const popup = document.getElementById('menuPopup');
  const controlBtn = document.querySelector('.control-btn');
  const dropdown = document.getElementById('dropdownMenu');
  const userBtn = document.querySelector('.user-btn');
  
  // Fechar popup do menu
  if (popup && !popup.contains(e.target) && !controlBtn.contains(e.target)) {
    popup.classList.remove('show');
  }
  
  // Fechar dropdown do usuário
  if (dropdown && !dropdown.contains(e.target) && !userBtn.contains(e.target)) {
    dropdown.classList.remove('show');
    userBtn.classList.remove('active');
  }
});

// Funções dos botões com efeitos avançados
function joinDiscord() {
  const button = event.target.closest('button');
  button.style.transform = 'scale(0.95)';
  button.innerHTML = '<i class="fab fa-discord"></i><span>Connecting...</span>';
  
  setTimeout(() => {
    button.style.transform = 'scale(1)';
    button.innerHTML = '<i class="fab fa-discord"></i><span>Community</span>';
    // Aqui você pode adicionar o link real do Discord
    window.open('https://discord.gg/scarlet', '_blank');
  }, 1500);
}

function openLogin() {
  window.location.href = 'login.html';
}

// Função removida - não usamos mais registro

function viewProfile() {
  if (!authSystem.currentUser) {
    alert('Você precisa estar logado!');
    return;
  }
  alert('Perfil do usuário: ' + authSystem.currentUser.username);
}

function viewSettings() {
  if (!authSystem.currentUser) {
    alert('Você precisa estar logado!');
    return;
  }
  alert('Configurações do usuário: ' + authSystem.currentUser.username);
}

function purchaseNow() {
  const button = event.target.closest('button');
  button.style.transform = 'scale(0.95)';
  button.innerHTML = '<div class="btn-content"><i class="fas fa-shopping-cart"></i><span>Processando...</span></div><div class="btn-glow"></div>';
  
  setTimeout(() => {
    button.style.transform = 'scale(1)';
    button.innerHTML = '<div class="btn-content"><i class="fas fa-shopping-cart"></i><span>Comprar Agora</span></div><div class="btn-glow"></div>';
    // Aqui você pode adicionar o link de compra
    alert('Redirecionando para página de compra...');
  }, 1500);
}

function generateTrigger() {
  const button = event.target.closest('button');
  button.style.transform = 'scale(0.95)';
  button.innerHTML = '<div class="btn-content"><i class="fas fa-code"></i><span>Redirecionando...</span></div>';
  
  setTimeout(() => {
    button.style.transform = 'scale(1)';
    button.innerHTML = '<div class="btn-content"><i class="fas fa-code"></i><span>Gerar Trigger</span></div>';
    // Redirecionar para a página de trigger
    window.location.href = 'trigger.html';
  }, 1000);
}

function downloadMenu() {
  if (!authSystem.currentUser) {
    alert('Você precisa estar logado para baixar o menu!');
    return;
  }
  
  const button = event.target.closest('.dropdown-item');
  if (button) {
    button.style.transform = 'scale(0.95)';
    button.innerHTML = '<i class="fas fa-download"></i><span>Baixando...</span>';
    
    setTimeout(() => {
      button.style.transform = 'scale(1)';
      button.innerHTML = '<i class="fas fa-download"></i><span>Baixar</span>';
      // Aqui você pode adicionar o link de download
      alert('Download iniciado!');
    }, 1500);
  }
}

function learnMore() {
  const button = event.target.closest('button');
  button.style.transform = 'scale(0.95)';
  button.innerHTML = '<div class="btn-content"><i class="fas fa-info-circle"></i><span>Carregando...</span></div>';
  
  setTimeout(() => {
    button.style.transform = 'scale(1)';
    button.innerHTML = '<div class="btn-content"><i class="fas fa-info-circle"></i><span>Saiba Mais</span></div>';
    // Scroll para a seção de features
    document.getElementById('features').scrollIntoView({ 
      behavior: 'smooth' 
    });
  }, 1000);
}

// Sistema de Autenticação
class ScarletAuthSystem {
  constructor() {
    this.init();
  }
  
  init() {
    this.initLoginForm();
    this.initRegisterForm();
  }
  
  initLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;
    
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;

      try {
        const response = await fetch('http://localhost:3000/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ username, password })
        });

        const data = await response.json();
        const msg = document.getElementById('loginMessage');

        if (data.success) {
          msg.textContent = 'Access granted! Welcome to Scarlet.';
          msg.style.color = '#ff1e1e';
          msg.style.textShadow = '0 0 10px #ff1e1e';
          setTimeout(() => {
            window.location.href = 'index.html';
          }, 1500);
        } else {
          msg.textContent = data.message;
          msg.style.color = '#ff1e1e';
        }
      } catch (error) {
        console.error('Erro no login:', error);
        const msg = document.getElementById('loginMessage');
        msg.textContent = 'Connection error. Please try again.';
        msg.style.color = '#ff1e1e';
      }
    });
  }
  
  initRegisterForm() {
    const registerForm = document.getElementById('registerForm');
    if (!registerForm) return;
    
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;
      const licenseKey = document.getElementById('licenseKey').value;
      
      try {
        const response = await fetch('http://localhost:3000/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ username, password, licenseKey })
        });
        
        const data = await response.json();
        const msg = document.getElementById('registerMessage');
        
        if (data.success) {
          msg.textContent = 'Registration successful! Welcome to the elite.';
          msg.style.color = '#ff1e1e';
          msg.style.textShadow = '0 0 10px #ff1e1e';
          setTimeout(() => {
            window.location.href = 'login.html';
          }, 2000);
        } else {
          msg.textContent = data.message;
          msg.style.color = '#ff1e1e';
        }
      } catch (error) {
        console.error('Erro no registro:', error);
        const msg = document.getElementById('registerMessage');
        msg.textContent = 'Connection error. Please try again.';
        msg.style.color = '#ff1e1e';
      }
    });
  }
}

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
  // Inicializar sistemas
  new ScarletParticleSystem();
  new ScarletAnimationSystem();
  new ScarletInteractionSystem();
  new ScarletAuthSystem();
  
  // Efeito de carregamento
  document.body.style.opacity = '0';
  setTimeout(() => {
    document.body.style.transition = 'opacity 0.8s ease';
    document.body.style.opacity = '1';
  }, 100);
});

// Adicionar estilos para animações
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple-animation {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
  
  .floating-element {
    animation: float 8s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% { 
      transform: translateY(0px) scale(1); 
      opacity: 0.3; 
    }
    50% { 
      transform: translateY(-30px) scale(1.2); 
      opacity: 0.8; 
    }
  }
`;
document.head.appendChild(style);