# Guia de Imagens para o Projeto DoaJá

Todas as imagens do site são atualmente placeholders SVG. Para tornar o site mais realista, substitui-os por fotografias reais. Aqui ficam sugestões organizadas por secção, com links para sites de fotos gratuitas (Unsplash e Pexels — uso livre, sem necessidade de atribuição).

## Como substituir

1. Descarrega a foto sugerida (ou outra parecida).
2. Renomeia o ficheiro para o nome indicado (ex: `banner-homepage.jpg`).
3. Coloca-o na pasta indicada, substituindo o `.svg` existente.
4. No HTML, troca a extensão `.svg` por `.jpg` (ou `.png`) na tag `<img>`.

## Imagens necessárias por pasta

### imagens/banners/

| Ficheiro sugerido | Descrição | Sugestão de pesquisa |
|---|---|---|
| `banner-homepage.jpg` | Mãos a entregar caixa de doação, sorrisos | unsplash.com → "donation hands" ou "charity africa" |
| `banner-sobre-nos.jpg` | Equipa de voluntários reunida | pexels.com → "volunteers team" |
| `banner-servicos.jpg` | Voluntário a separar alimentos/roupas | unsplash.com → "food bank" |
| `banner-galeria.jpg` | Multidão de pessoas felizes | unsplash.com → "community happy" |
| `banner-testemunhos.jpg` | Pessoas conversando, abraço | pexels.com → "people hug" |
| `banner-blog.jpg` | Mãos a escrever ou livros abertos | unsplash.com → "writing journal" |
| `banner-faq.jpg` | Pessoa pensativa com dúvidas | pexels.com → "thinking question" |
| `banner-contactos.jpg` | Telefone, computador, escritório | unsplash.com → "office contact" |
| `imagem-doacao-alimentos.jpg` | Caixas com alimentos não perecíveis | pexels.com → "food donation box" |
| `imagem-doacao-roupas.jpg` | Roupas dobradas em caixas | unsplash.com → "clothes donation" |
| `imagem-blog.jpg` | Genérica de blog/notícias | usar a SVG ou pesquisar "news article" |

### imagens/equipa/

Substituir `foto-membro-equipa.svg` por 4 fotos profissionais de pessoas (podem ser dos teus colegas de turma, com autorização). Nomenclatura sugerida:
- `equipa-presidente.jpg`
- `equipa-coordenador-doacoes.jpg`
- `equipa-coordenadora-instituicoes.jpg`
- `equipa-responsavel-comunicacao.jpg`

Pesquisa Unsplash: "professional portrait african" ou "team member".

### imagens/galeria/

Substituir `foto-galeria.svg` por 12 fotos de ações de doação (genéricas se não tiveres reais):
- `galeria-acao-01.jpg` a `galeria-acao-12.jpg`

Pesquisa: "community service", "donation event", "volunteers helping", "food distribution africa".

### imagens/testemunhos/

Substituir `avatar-pessoa.svg` por 6 retratos de pessoas (para os depoimentos):
- `testemunho-maria-cassinda.jpg`
- `testemunho-joao-baptista.jpg`
- `testemunho-ana-luisa.jpg`
- `testemunho-pedro-mateus.jpg`
- `testemunho-irma-conceicao.jpg`
- `testemunho-domingos-cassule.jpg`

Pesquisa: "portrait smile", "african portrait", "headshot".

### imagens/icones/

O ícone de instituição já existe (`icone-instituicao.svg`). Para os ícones dos serviços, podes usar:
- Heroicons: heroicons.com (gratuitos, SVG)
- Feather Icons: feathericons.com
- Tabler Icons: tabler-icons.io

## Sites recomendados (todos gratuitos, sem atribuição obrigatória)

- **Unsplash** — unsplash.com (fotos de alta qualidade)
- **Pexels** — pexels.com (fotos e vídeos)
- **Pixabay** — pixabay.com (fotos, ilustrações, vetores)
- **Freepik** — freepik.com (alguns gratuitos, outros pagos)

## Dicas para a defesa do projeto

Se o professor perguntar sobre as imagens, podes explicar:
- Por que escolheste cada imagem (relevância ao contexto, mensagem).
- Onde foi descarregada (atribuir mesmo que não seja obrigatório).
- Como otimizaste para web (compressão, formato, dimensões).

Para comprimir imagens sem perder qualidade, usa:
- TinyPNG (tinypng.com) — comprime JPG e PNG
- Squoosh (squoosh.app) — Google, mais opções

Dimensões recomendadas:
- Banner topo: 1920 × 600 px
- Galeria: 800 × 600 px
- Equipa: 400 × 400 px (quadrada)
- Avatar testemunho: 200 × 200 px
