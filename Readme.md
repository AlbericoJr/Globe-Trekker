# Globe Trekker

> Um guia visual de viagens para descobrir destinos, planejar roteiros e encontrar inspiração para a próxima aventura.

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-f08a5d)
![HTML5](https://img.shields.io/badge/HTML5-e34f26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572b6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-f7df1e?logo=javascript&logoColor=111111)

## Acesso ao site

- **Demonstração online:** [Acessar o Globe Trekker](https://SEU-USUARIO.github.io/SEU-REPOSITORIO/)


## Sobre o projeto

O Globe Trekker é um site estático de turismo desenvolvido em português do Brasil. A experiência combina inspiração visual, catálogo de destinos, roteiros de viagem, artigos e uma loja de produtos para viajantes.

O projeto foi criado com foco em uma navegação simples, visual editorial e boa adaptação para telas grandes, tablets e celulares.

## Prévia do site

Use esta seção para adicionar capturas de tela reais do projeto. Salve as imagens na pasta `docs/images/` e substitua os nomes dos arquivos nos exemplos abaixo.

### Página inicial

![Página inicial do Globe Trekker](docs/images/home.png)

### Destinos

![Catálogo de destinos](docs/images/destinos.png)

### Planos de viagem

![Planos de viagem](docs/images/planos-de-viagem.png)

### Loja

![Loja Globe Trekker](docs/images/loja.png)

### Blog

![Artigos do Globe Trekker](docs/images/blog.png)

> Caso as imagens ainda não existam, os espaços acima funcionam como referência para organizar os screenshots que serão adicionados posteriormente.

## Páginas disponíveis

| Página            | Arquivo                  | Descrição                                                                       |
| ----------------- | ------------------------ | ------------------------------------------------------------------------------- |
| Página inicial    | `index.html`             | Hero, destinos em destaque, inspiração, histórias, depoimentos e newsletter.    |
| Todos os destinos | `todos-os-destinos.html` | Catálogo organizado por regiões do mundo.                                       |
| Planos de viagem  | `plano-de-viagem.html`   | Roteiros prontos com duração, preço e formulário de interesse.                  |
| Loja              | `loja.html`              | Produtos de viagem separados por categoria, favoritos e carrinho demonstrativo. |
| Blog              | `artigos.html`           | Artigos filtráveis por comida e bebida, compras, hotéis e orçamento.            |

## Funcionalidades

- Navegação responsiva com menu mobile.
- Barra de progresso de leitura e cabeçalho com estado ao rolar.
- Animações de entrada acionadas conforme o conteúdo aparece na tela.
- Filtros por região na página de destinos.
- Filtros por categoria no blog e na loja.
- Sistema visual de favoritos para destinos e produtos.
- Contador de itens do carrinho na loja.
- Formulários com mensagens de confirmação na própria página.
- Rolagem suave entre seções e botão para voltar ao topo.
- Carrossel visual simples na área de destaques.
- Suporte a `prefers-reduced-motion` para reduzir animações quando solicitado pelo sistema.

## Tecnologias e recursos

- **HTML5 semântico** para estrutura e acessibilidade básica.
- **CSS3 puro**, com Grid, Flexbox, media queries, animações e variáveis de cor.
- **JavaScript puro**, sem frameworks ou bibliotecas de lógica.
- **Google Fonts:** Poppins e Inter.
- **Font Awesome 6.5.1** para ícones.
- **Picsum Photos** para imagens provisórias de composição visual.

## Estrutura do projeto

```text
Globe Trekker/
├── index.html
├── todos-os-destinos.html
├── plano-de-viagem.html
├── loja.html
├── artigos.html
├── Documento.md
├── Readme.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

Para organizar screenshots no repositório, você pode adicionar:

```text
├── docs/
│   └── images/
│       ├── home.png
│       ├── destinos.png
│       ├── planos-de-viagem.png
│       ├── loja.png
│       └── blog.png
```

## Personalização

- Edite o conteúdo das páginas diretamente nos arquivos `.html`.
- Atualize cores, espaçamentos, tipografia e responsividade em `css/style.css`.
- Adicione ou altere filtros, formulários e interações em `js/script.js`.
- Troque as imagens do Picsum Photos por imagens próprias ou licenciadas antes de publicar em produção.
- Atualize os textos alternativos (`alt`) sempre que substituir imagens.

## Créditos

- Ícones: [Font Awesome](https://fontawesome.com/)
- Fontes: [Google Fonts](https://fonts.google.com/)
- Imagens provisórias: [Picsum Photos](https://picsum.photos/)
