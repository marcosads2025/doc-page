# Área de Acesso aos Documentos

Sistema web para acesso e organização de documentos do Google Drive, desenvolvido com boas práticas de programação.

## 📁 Estrutura do Projeto

```
Doc page/
├── index.html          # Página principal (HTML semântico)
├── styles.css          # Estilos CSS organizados
├── script.js           # Lógica JavaScript modular
├── README.md           # Documentação do projeto
└── minhadocpage.html   # Versão original (legado)
```

## 🚀 Funcionalidades

- **Configuração de Link**: Permite configurar o link da pasta do Google Drive
- **Exibição de Pastas**: Visualização organizada das pastas em formato de grid
- **Armazenamento Local**: Salva preferências no localStorage do navegador
- **Design Responsivo**: Interface adaptável para diferentes dispositivos
- **Acessibilidade**: Suporte a leitores de tela e navegação por teclado

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e acessibilidade
- **CSS3**: Design moderno com Grid e Flexbox
- **JavaScript ES6+**: Programação orientada a objetos
- **LocalStorage**: Armazenamento no cliente

## 📋 Boas Práticas Implementadas

### 1. Separação de Responsabilidades
- **HTML**: Estrutura e conteúdo semântico
- **CSS**: Apresentação e estilos visuais
- **JavaScript**: Comportamento e lógica da aplicação

### 2. Organização do Código
- Classes e métodos bem definidos
- Comentários descritivos
- Nomenclatura padronizada
- Código modular e reutilizável

### 3. Acessibilidade
- Tags semânticas HTML5
- Atributos ARIA
- Navegação por teclado
- Contraste de cores adequado

### 4. Performance
- CSS otimizado
- JavaScript não-bloqueante
- Imagens com dimensões definidas
- Lazy loading implementado

### 5. Responsividade
- Mobile-first approach
- Media queries para diferentes telas
- Layout flexível com Grid e Flexbox

## 🔧 Como Usar

1. Abra o arquivo `index.html` em um navegador moderno
2. Insira o link da sua pasta do Google Drive no campo de configuração
3. Clique em "Salvar Link"
4. As pastas serão exibidas automaticamente
5. Clique em qualquer pasta para abri-la em nova aba

## 📱 Compatibilidade

- **Navegadores**: Chrome, Firefox, Safari, Edge (versões recentes)
- **Dispositivos**: Desktop, Tablet, Mobile
- **Resolução**: Mínima 320px (mobile)

## 🔒 Segurança

- Validação de URLs do Google Drive
- Atributos `rel="noopener noreferrer"` em links externos
- Sanitização de entradas do usuário
- Uso seguro do localStorage

## 🎯 Melhorias Futuras

- [ ] Sistema de autenticação
- [ ] Upload de arquivos direto
- [ ] Busca de documentos
- [ ] Temas personalizados
- [ ] Integração com múltiplos drives

## 👨‍💻 Desenvolvedor

**José Marcos**
- Desenvolvimento front-end
- UI/UX Design
- Boas práticas de programação

## 📄 Licença

Este projeto é para uso educacional e demonstrativo.

---

**Nota**: Mantenha o arquivo `minhadocpage.html` apenas para referência da versão original.
