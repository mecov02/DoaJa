# Projeto DoaJá - Interação Homem-Máquina

Plataforma de doação solidária em Benguela, Angola. Liga doadores de alimentos e roupas a instituições de caridade locais.

## Como abrir o site

1. Faz duplo-clique no ficheiro `index.html` na raiz da pasta `DoaJa/`.
2. O site abrirá no teu navegador. A partir daí, todos os links e páginas funcionam normalmente.

## Estrutura do projeto (organizada como pacotes Java)

```
DoaJa/
├── index.html                          ← Página principal (Homepage)
│
├── paginas/                            ← Todas as outras páginas
│   ├── sobre-nos.html
│   ├── servicos.html
│   ├── galeria.html
│   ├── testemunhos.html
│   ├── blog.html
│   ├── faq.html
│   ├── contactos.html
│   ├── newsletter.html
│   ├── politica-privacidade.html
│   ├── termos-condicoes.html
│   ├── mapa-site.html
│   └── pagina-nao-encontrada.html      ← Página 404
│
├── css/                                ← Folhas de estilo
│   ├── global.css                      ← Variáveis, reset, tipografia, componentes
│   ├── cabecalho.css                   ← Estilo do header e menu
│   ├── rodape.css                      ← Estilo do footer
│   ├── responsivo.css                  ← Media queries globais
│   └── paginas/                        ← CSS específico por página
│       ├── homepage.css
│       ├── sobre-nos.css
│       ├── servicos.css
│       ├── galeria.css
│       ├── testemunhos.css
│       ├── blog.css
│       ├── faq.css
│       ├── contactos.css
│       ├── newsletter.css
│       ├── legais.css                  ← Política + Termos
│       ├── mapa-site.css
│       └── pagina-nao-encontrada.css
│
└── imagens/                            ← Recursos visuais
    ├── logotipo/
    │   ├── logo-doaja.svg
    │   └── favicon.svg
    ├── banners/
    ├── equipa/
    ├── galeria/
    ├── testemunhos/
    └── icones/
```

## Convenções de nomenclatura usadas

| Elemento | Convenção | Exemplo |
|---|---|---|
| Ficheiros HTML | minúsculas com hífen | `sobre-nos.html` |
| Ficheiros CSS | minúsculas com hífen | `mapa-site.css` |
| IDs | minúsculas com hífen, descritivos em português | `#menu-principal`, `#seccao-heroi` |
| Classes | minúsculas com hífen, estilo BEM | `.cartao`, `.cartao__titulo`, `.cartao--destaque` |
| Imagens | descritivas em minúsculas com hífen | `logo-doaja.svg`, `banner-homepage.jpg` |
| Pastas | minúsculas, palavras em português | `paginas/`, `imagens/`, `css/` |

## Identidade visual

| Cor | Código | Uso |
|---|---|---|
| Laranja primário | #E8743B | Botões principais, destaques, CTAs |
| Verde secundário | #2E8B57 | Acentos, instituições, sucesso |
| Creme | #FFF8F0 | Fundos |
| Cinzento escuro | #1F2937 | Texto principal |

**Tipografia:** Poppins (títulos) + Open Sans (corpo), ambas via Google Fonts.

## Páginas implementadas (13 unicas)

Todas as páginas obrigatórias pelo professor estão implementadas:

1. ✓ Homepage (`index.html`)
2. ✓ Sobre Nós (`sobre-nos.html`)
3. ✓ Serviços (`servicos.html`)
4. ✓ Galeria / Portefólio (`galeria.html`)
5. ✓ Testemunhos (`testemunhos.html`)
6. ✓ Blog (`blog.html`)
7. ✓ FAQ (`faq.html`)
8. ✓ Contactos (`contactos.html`)
9. ✓ Política de Privacidade (`politica-privacidade.html`)
10. ✓ Termos e Condições (`termos-condicoes.html`)
11. ✓ Mapa do Site (`mapa-site.html`)
12. ✓ Newsletter (`newsletter.html`)
13. ✓ Página 404 (`pagina-nao-encontrada.html`)

## Recomendações da defesa cumpridas

- ✓ Estrutura organizada (semelhante a pacotes Java)
- ✓ Sem frameworks (apenas HTML + CSS puro)
- ✓ Nomenclaturas perceptíveis em português
- ✓ Site responsivo para mobile, tablet e desktop
- ✓ Identidade visual coerente (cores, fonte, espaçamentos)
- ✓ Navegação simples e rápida (menu fixo + breadcrumbs)
- ✓ Área para marketing de conteúdo (Blog, Newsletter)
- ✓ Integração com redes sociais (Facebook, Instagram, WhatsApp)
- ✓ Otimização SEO básica (meta tags, semântica)
- ✓ Foco no cliente (CTAs claros em todas as páginas)
- ✓ Escrita persuasiva em português de Angola
- ✓ Mapa do site
- ✓ Página 404 personalizada

## Tópicos importantes para a defesa

### Acessibilidade
- Todos os elementos têm atributos `alt` nas imagens
- Labels associados aos campos de formulário
- Atributos `aria-label` em ícones e botões
- Foco visível em todos os elementos interativos
- Estrutura semântica (header, main, footer, nav, article, section)

### Responsividade
- Breakpoints: 968px (tablet) e 600px (mobile)
- Menu hambúrguer mobile feito apenas com CSS (truque do checkbox)
- Grids que se adaptam (4 → 2 → 1 colunas)
- Tipografia escalável

### Estrutura BEM (Block Element Modifier)
- Block: `.cartao`
- Element: `.cartao__titulo`, `.cartao__icone`
- Modifier: `.botao--principal`, `.seccao--escura`

### CSS sem JavaScript
- Menu mobile: input checkbox + label + `:checked`
- FAQ accordion: tag `<details>` + `<summary>` nativas
- Animações: `@keyframes` + `transition`
- Hover effects: pseudo-classes `:hover`, `:focus`

## Notas sobre as imagens

As imagens atuais são placeholders SVG criados especificamente para o projeto. Para um resultado mais profissional, podes substituir por fotografias reais. Vê o ficheiro `SUGESTOES-IMAGENS.md` para guia detalhado.

## Contacto

Caso tenhas dúvidas sobre o projeto, todas as decisões de design e implementação estão documentadas nos comentários do código (HTML e CSS).
