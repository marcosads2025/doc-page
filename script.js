/**
 * Arquivo de JavaScript para a página de acesso a documentos
 * Funcionalidades de gerenciamento de links e exibição de pastas
 */

/**
 * Classe responsável por gerenciar a aplicação de documentos
 */
class DocumentManager {
  constructor() {
    this.storageKey = 'driveLink';
    this.defaultLink = 'https://drive.google.com/drive/folders/14-oHc7Mb_oKgM_MqacfF9sdJudaj6iy3?usp=sharing';
    this.pastasPadrao = [
      { nome: 'Projetos', id: null },
      { nome: 'Contratos', id: null },
      { nome: 'Documentos Importantes', id: null },
      { nome: 'PDF Apostilas', id: null }
    ];
    this.init();
  }

  /**
   * Inicializa a aplicação
   */
  init() {
    this.bindEvents();
    this.carregarPastas();
  }

  /**
   * Vincula eventos aos elementos DOM
   */
  bindEvents() {
    const salvarButton = document.getElementById('salvarButton');
    if (salvarButton) {
      salvarButton.addEventListener('click', () => this.salvarLink());
    }

    const linkInput = document.getElementById('linkDrive');
    if (linkInput) {
      linkInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          this.salvarLink();
        }
      });
    }
  }

  /**
   * Salva o link do Drive no localStorage
   * @returns {boolean} - Retorna true se o link foi salvo com sucesso
   */
  salvarLink() {
    const input = document.getElementById('linkDrive');
    const url = input.value.trim();

    if (!this.validarURL(url)) {
      this.mostrarMensagem('Por favor, insira uma URL válida do Google Drive', 'erro');
      return false;
    }

    try {
      localStorage.setItem(this.storageKey, url);
      input.value = '';
      this.mostrarMensagem('Link salvo com sucesso!', 'sucesso');
      this.carregarPastas();
      return true;
    } catch (error) {
      console.error('Erro ao salvar o link:', error);
      this.mostrarMensagem('Erro ao salvar o link. Tente novamente.', 'erro');
      return false;
    }
  }

  /**
   * Valida se a URL é do Google Drive
   * @param {string} url - URL a ser validada
   * @returns {boolean} - Retorna true se a URL for válida
   */
  validarURL(url) {
    if (!url) return false;
    
    const driveRegex = /^https:\/\/drive\.google\.com\/drive\/folders\/[a-zA-Z0-9_-]+/;
    return driveRegex.test(url);
  }

  /**
   * Carrega e exibe as pastas na interface
   */
  carregarPastas() {
    const driveLink = this.getLinkSalvo();
    const container = document.getElementById('pastas');
    
    if (!container) {
      console.error('Container de pastas não encontrado');
      return;
    }

    this.limparContainer(container);
    this.renderizarPastas(container, driveLink);
  }

  /**
   * Obtém o link salvo no localStorage ou o link padrão
   * @returns {string} - Link do Drive
   */
  getLinkSalvo() {
    try {
      return localStorage.getItem(this.storageKey) || this.defaultLink;
    } catch (error) {
      console.error('Erro ao recuperar link salvo:', error);
      return this.defaultLink;
    }
  }

  /**
   * Limpa o container de pastas
   * @param {HTMLElement} container - Elemento container
   */
  limparContainer(container) {
    container.innerHTML = '';
  }

  /**
   * Renderiza as pastas no container
   * @param {HTMLElement} container - Elemento container
   * @param {string} driveLink - Link do Drive
   */
  renderizarPastas(container, driveLink) {
    const pastas = this.pastasPadrao.map(pasta => ({
      ...pasta,
      id: pasta.id || driveLink
    }));

    pastas.forEach(pasta => {
      const pastaElement = this.criarElementoPasta(pasta);
      container.appendChild(pastaElement);
    });
  }

  /**
   * Cria um elemento de pasta
   * @param {Object} pasta - Objeto com dados da pasta
   * @returns {HTMLElement} - Elemento da pasta
   */
  criarElementoPasta(pasta) {
    const div = document.createElement('div');
    div.className = 'pasta';
    
    const link = document.createElement('a');
    link.href = pasta.id;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = pasta.nome;
    link.title = `Abrir pasta ${pasta.nome} em nova aba`;

    const img = document.createElement('img');
    img.src = 'https://cdn-icons-png.flaticon.com/512/716/716784.png';
    img.width = 64;
    img.height = 64;
    img.alt = `Ícone da pasta ${pasta.nome}`;

    div.appendChild(img);
    div.appendChild(link);

    return div;
  }

  /**
   * Exibe uma mensagem para o usuário
   * @param {string} mensagem - Mensagem a ser exibida
   * @param {string} tipo - Tipo da mensagem (sucesso, erro, info)
   */
  mostrarMensagem(mensagem, tipo = 'info') {
    // Criar elemento de mensagem
    const mensagemDiv = document.createElement('div');
    mensagemDiv.className = `mensagem mensagem-${tipo}`;
    mensagemDiv.textContent = mensagem;
    mensagemDiv.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 1rem 1.5rem;
      border-radius: 6px;
      color: white;
      font-weight: 500;
      z-index: 1000;
      transform: translateX(100%);
      transition: transform 0.3s ease;
      max-width: 300px;
      word-wrap: break-word;
    `;

    // Definir cor baseada no tipo
    switch (tipo) {
      case 'sucesso':
        mensagemDiv.style.backgroundColor = '#4caf50';
        break;
      case 'erro':
        mensagemDiv.style.backgroundColor = '#f44336';
        break;
      default:
        mensagemDiv.style.backgroundColor = '#2196f3';
    }

    document.body.appendChild(mensagemDiv);

    // Animar entrada
    setTimeout(() => {
      mensagemDiv.style.transform = 'translateX(0)';
    }, 100);

    // Remover após 3 segundos
    setTimeout(() => {
      mensagemDiv.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (mensagemDiv.parentNode) {
          mensagemDiv.parentNode.removeChild(mensagemDiv);
        }
      }, 300);
    }, 3000);
  }
}

/**
 * Função de fallback para salvar link (compatibilidade)
 * @deprecated Use DocumentManager.salvarLink()
 */
function salvarLink() {
  if (window.documentManager) {
    return window.documentManager.salvarLink();
  }
  console.warn('DocumentManager não inicializado');
}

/**
 * Função de fallback para montar pastas (compatibilidade)
 * @deprecated Use DocumentManager.carregarPastas()
 */
function montarPastas() {
  if (window.documentManager) {
    window.documentManager.carregarPastas();
  } else {
    console.warn('DocumentManager não inicializado');
  }
}

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
  window.documentManager = new DocumentManager();
});

// Fallback para compatibilidade com window.onload
window.onload = function() {
  if (!window.documentManager) {
    window.documentManager = new DocumentManager();
  }
};
