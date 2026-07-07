# Guia de Hospedagem no GitHub Pages

Este documento explica passo a passo como publicar o site DoaJá gratuitamente no GitHub Pages, de forma que fique acessível através de uma URL pública.

## Porque GitHub Pages?

Escolhi o GitHub Pages porque é:

- **Gratuito** — sem custos nem prazos de expiração
- **Fiável** — usado por milhões de programadores em todo o mundo
- **Simples** — publicação automática ao fazer push do código
- **Standard académico** — é o serviço mais usado por estudantes para portefólios
- **Domínio HTTPS** — o teu site fica em https://username.github.io/DoaJa/
- **Sem servidor** — como o site é 100% HTML, CSS e JavaScript (sem backend), o GitHub Pages é perfeito

## Passo a passo

### 1. Criar uma conta no GitHub (se ainda não tiveres)

Vai a https://github.com e regista-te com o teu e-mail. É gratuito.

### 2. Instalar o Git no computador

**Windows:** Descarrega em https://git-scm.com/download/win e instala com as opções por defeito.

**Verificar instalação:** abre o cmd/PowerShell e escreve:

```bash
git --version
```

Deve mostrar algo como `git version 2.xx.x`.

### 3. Criar um repositório no GitHub

1. Faz login em github.com.
2. Carrega no botão verde **"New"** (ou vai a github.com/new).
3. Preenche:
   - **Repository name:** `DoaJa`
   - **Description:** "Plataforma de doação solidária em Benguela"
   - **Public** (obrigatório para GitHub Pages grátis)
   - **NÃO** marques "Add README" (o teu projeto já tem os seus)
4. Carrega em **"Create repository"**.

### 4. Enviar o projeto para o GitHub

Abre o terminal na pasta `DoaJa/` do teu computador e executa:

```bash
git init
git add .
git commit -m "Primeira versao do site DoaJa"
git branch -M main
git remote add origin https://github.com/O_TEU_USERNAME/DoaJa.git
git push -u origin main
```

Vai pedir-te para autenticares. Usa o teu username do GitHub e uma **Personal Access Token** (não a password) — cria uma em github.com/settings/tokens.

### 5. Ativar o GitHub Pages

1. Vai ao teu repositório em github.com.
2. Carrega em **Settings** (no topo).
3. No menu lateral, carrega em **Pages**.
4. Em "Build and deployment":
   - **Source:** Deploy from a branch
   - **Branch:** `main` / `/ (root)`
5. Carrega em **Save**.

Espera 2-3 minutos. Depois recarrega a página — vais ver uma mensagem verde a dizer:

> Your site is live at https://O_TEU_USERNAME.github.io/DoaJa/

### 6. Testar

Abre a URL num navegador. O site deve carregar exactamente como no teu computador.

## URL do site publicado

Depois de publicares, a tua URL será:

```
https://O_TEU_USERNAME.github.io/DoaJa/
```

**Exemplo:** se o teu username for `mecov`, o site fica em `https://mecov.github.io/DoaJa/`.

## Testar noutros navegadores

O professor pediu que o site funcionasse em Chrome, Safari, Edge e Firefox. Depois de publicar, testa em cada um:

- **Chrome:** já tens
- **Firefox:** https://mozilla.org/firefox
- **Edge:** já vem instalado no Windows
- **Safari:** só disponível em Mac/iPhone (pede a alguém que teste)

## Testar responsividade

Abre o site publicado no Chrome, carrega em **F12** para abrir as ferramentas de programador, e depois em **Ctrl+Shift+M** (ou o ícone de telemóvel). Podes escolher diferentes tamanhos de ecrã (iPhone, iPad, etc.) para veres se está tudo responsivo.

## Actualizar o site depois

Sempre que fizeres alterações no teu computador, executa no terminal:

```bash
git add .
git commit -m "Descricao da alteracao"
git push
```

O GitHub Pages faz o deploy automaticamente em 1-2 minutos.

## Alternativas ao GitHub Pages

Se algum dia quiseres mudar de plataforma, estas opções também são grátis:

- **Netlify** (netlify.com) — arrastar e largar a pasta, sem Git
- **Vercel** (vercel.com) — similar ao Netlify, muito rápido
- **Cloudflare Pages** (pages.cloudflare.com) — muito rápido, ilimitado

Mas para o teu projeto de IHM, o GitHub Pages é mais que suficiente.

## Configurar Google Analytics (opcional)

O site já tem o código do Google Analytics preparado. Para o activar:

1. Vai a https://analytics.google.com e cria uma conta.
2. Cria uma nova propriedade para o teu site.
3. Copia o ID que aparece (formato `G-XXXXXXXXXX`).
4. Substitui `G-XXXXXXXXXX` em todas as páginas HTML do site (podes usar Ctrl+H no editor de texto).
5. Faz push das alterações para o GitHub.

Em 24 horas verás as primeiras estatísticas de visitantes em analytics.google.com.

## O que dizer ao professor

Quando fores para a defesa, podes dizer:

> "O site está publicado em https://O_TEU_USERNAME.github.io/DoaJa/, alojado no GitHub Pages, que é um serviço gratuito da Microsoft/GitHub muito usado para projetos académicos. É acessível por HTTPS, funciona em Chrome, Safari, Edge e Firefox, é totalmente responsivo, e tem código do Google Analytics preparado para monitorização de visitantes."

Boa sorte, Mecov!
