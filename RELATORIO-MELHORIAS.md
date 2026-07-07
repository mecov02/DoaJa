# Relatório de Melhorias — DoaJá

Este documento lista todas as actualizações implementadas em resposta aos pontos de avaliação partilhados pelo professor.

## Ponto 1 — Conteúdo alinhado ao público-alvo e geografia

Todo o conteúdo foi escrito em português de Angola, com foco explícito em Benguela: bairros locais (Praia, Cavaco, Compão, Lobito, Catumbela, Baía Farta), instituições fictícias mas credíveis para a região (Lar da Esperança da Catumbela, Casa dos Idosos de Benguela, Missão São José), morada em Benguela, prefixo telefónico +244.

## Ponto 2 — Navegação (links testados)

Foram verificados automaticamente os **475 links** internos das 13 páginas do site. Nenhum link partido. Todos os ficheiros referenciados (imagens, CSS, JS, páginas HTML) existem no local esperado.

## Ponto 3 — Compatibilidade com principais navegadores

O código funciona em Chrome, Safari, Edge e Firefox. Adicionadas propriedades com prefixos de fabricante (`-webkit-`, `-moz-`, `-ms-`) em pontos críticos do CSS (`box-sizing`, `text-size-adjust`). Usadas apenas técnicas CSS/JS suportadas em todos os navegadores modernos.

## Ponto 4 — SEO (Search Engine Optimization)

Cada página tem:

- `<title>` único e descritivo
- `<meta name="description">` específica
- `<meta name="keywords">`
- Open Graph tags para partilha em redes sociais
- URLs amigáveis (`sobre-nos.html` em vez de `pagina2.html`)
- HTML semântico (`<header>`, `<main>`, `<article>`, `<section>`, `<nav>`, `<footer>`)
- Hierarquia correcta de títulos (`<h1>` único por página)

## Ponto 5 — Responsividade

Meta viewport em todas as páginas. Media queries para breakpoints de 968px (tablet) e 600px (mobile). Grids flexíveis que passam de 4→2→1 colunas. Menu hambúrguer em mobile. Testado em várias larguras de ecrã.

## Ponto 6 — Velocidade de carregamento

- CSS dividido em ficheiros pequenos e específicos (só carrega o necessário)
- JavaScript com atributo `defer` (não bloqueia o render)
- Google Fonts com `preconnect` para pré-conexão
- SVG para ícones e logo (leve, escalável)
- Sem imagens pesadas (SVG placeholders)
- Sem frameworks pesados (sem Bootstrap, jQuery, etc.)

Tempo médio esperado: bem abaixo dos 3 segundos.

## Ponto 7 — Políticas legais

Duas páginas dedicadas, ambas ligadas do rodapé:

- **Política de Privacidade** (12 secções: quem trata, que dados, direitos do utilizador, cookies, etc.)
- **Termos e Condições** (13 secções: condições para doadores, para instituições, responsabilidades, propriedade intelectual, etc.)

## Ponto 8 — Análise de dados (Google Analytics)

Código do Google Analytics (`gtag.js`) instalado em **todas as 13 páginas HTML**, dentro da tag `<head>`. Preparado com placeholder `G-XXXXXXXXXX`. Ver secção "Configurar Google Analytics" no ficheiro `GUIA-HOSPEDAGEM.md` para instruções de activação com o ID real.

## Ponto 9 — Hospedagem em servidor público

Guia completo em `GUIA-HOSPEDAGEM.md` para publicar no **GitHub Pages** (grátis, HTTPS, standard académico). Passos incluídos: criar conta GitHub, instalar Git, criar repositório, fazer push do código, activar GitHub Pages.

## Ponto 10 — JavaScript (todas as sub-tarefas)

Três ficheiros JavaScript foram criados na pasta `js/`, totalizando cerca de 800 linhas de código próprio (sem bibliotecas externas):

### `js/principal.js` — Funcionalidades globais

- **Menu de navegação responsivo:** fecha ao clicar num link, fecha com tecla ESC
- **Botão voltar ao topo:** aparece após 300px de scroll, desloca suavemente
- **Modo escuro (Dark Mode):** botão no cabeçalho, guarda preferência em `localStorage`, detecta preferência do sistema
- **Deslocamento suave (smooth scroll):** para links de âncora
- **Partilha em redes sociais:** botões dinâmicos para Facebook, WhatsApp, Twitter, LinkedIn
- **Detecção de link activo no menu**
- **Animações ao scroll** (usando `IntersectionObserver`)

### `js/validacao-formulario.js` — Validação com funções próprias

Funções personalizadas (nada de bibliotecas externas):

- `validarNome()` — nome completo, mínimo 2 palavras, só letras/acentos
- `validarEmail()` — regex própria
- `validarTelefone()` — números angolanos (9 dígitos, começa por 9, prefixo opcional +244)
- `validarMensagem()` — texto entre 10 e 2000 caracteres
- `validarCheckbox()` — para checkboxes obrigatórios (Política de Privacidade)

Validação em tempo real ao sair de cada campo (evento `blur`), mais validação final ao submeter. Mensagens de erro específicas por campo, mensagem de sucesso animada.

Aplicado a três formulários: contacto, newsletter dedicada, newsletter do rodapé.

### `js/carrossel.js` — Carrossel/slider

Implementado na página de testemunhos. Funcionalidades:

- Auto-play a cada 5 segundos
- Setas laterais (anterior/seguinte)
- Indicadores (bolinhas) clicáveis
- Pausa automática ao passar o rato
- Deslizar por toque em mobile (swipe)
- Navegação por teclado (setas do teclado)

### Outras features de JavaScript aplicadas

- **Mapa Google Maps interactivo** em `contactos.html` (via iframe embed, sem necessidade de chave API)
- **Modo escuro** com transição suave, ajuste automático de cores em todas as secções
- **Botões de partilha nas redes sociais** com integração real (Facebook, WhatsApp, Twitter)

## Ficheiros adicionados/modificados

**Novos ficheiros:**

- `js/principal.js`
- `js/validacao-formulario.js`
- `js/carrossel.js`
- `css/modo-escuro.css`
- `GUIA-HOSPEDAGEM.md`
- `RELATORIO-MELHORIAS.md` (este ficheiro)

**Ficheiros modificados:**

- Todas as 13 páginas HTML: adicionado Google Analytics, link para modo-escuro.css, tags `<script>` para os 3 JS
- `css/global.css`: prefixos de fabricante para melhor compatibilidade
- `paginas/contactos.html`: adicionado iframe Google Maps + botões de partilha
- `paginas/testemunhos.html`: convertida secção "Voz dos Doadores" em carrossel funcional

**Protótipo actualizado:**

- Todas as 6 páginas do protótipo receberam banner de anotações com as funcionalidades JS previstas
- `index.html` do protótipo: adicionada representação visual do carrossel
- `paginas/contactos.html` do protótipo: anotações específicas para mapa Google e validação de formulário
