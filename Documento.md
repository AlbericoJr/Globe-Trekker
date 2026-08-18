# Recursos utilizados — Globe Trekker (clone)

Documento de referência com tudo que foi usado para construir o projeto.

## Estrutura de arquivos
```
globetrekker/
├── index.html        → estrutura e conteúdo (traduzido para pt-BR)
├── css/style.css      → design system, layout, responsividade e animações
├── js/script.js       → interações e efeitos
└── RECURSOS.md         → este documento
```

## Tecnologias
- **HTML5** semântico (`header`, `main`, `section`, `article`, `footer`)
- **CSS3** puro — sem frameworks (Grid, Flexbox, `clip-path`/`mask`, `offset-path`, `@media`, `prefers-reduced-motion`)
- **JavaScript** puro (Vanilla JS) — sem bibliotecas, usando `IntersectionObserver`, `Element.animate()` e eventos de formulário

## Fontes (Google Fonts)
- **Poppins** (400/500/600/700/800) — títulos e destaques, para transmitir a personalidade arredondada e amigável da marca
- **Inter** (400/500/600/700) — textos de corpo, legibilidade em qualquer tamanho de tela
- Carregadas via `<link>` no `<head>`, com `preconnect` para `fonts.googleapis.com` e `fonts.gstatic.com`

## Ícones
- **Font Awesome 6.5.1** (Free), via CDN `cdnjs.cloudflare.com`
- Usados em: navegação (busca), logotipo (avião), redes sociais no rodapé, corações de "curtir" nos destinos, estrelas do depoimento, botão de reproduzir vídeo, seta de "voltar ao topo", calendário/relógio nas meta-informações dos artigos

## Imagens
- Fotos de placeholder geradas dinamicamente pelo serviço **Picsum Photos** (`picsum.photos/seed/…`), usadas apenas para compor o layout no lugar das fotos originais do print de referência. Para publicar em produção, recomenda-se substituir por fotos próprias ou licenciadas (ex.: banco de imagens contratado pela empresa).

## Paleta de cores (extraída do print de referência)
| Token | Hex | Uso |
|---|---|---|
| `--cream` | `#FBF2E9` | fundo principal |
| `--cream-tint` | `#F5E9DC` | seções alternadas |
| `--ink` | `#241F1A` | texto principal / rodapé |
| `--ink-soft` | `#5B5348` | texto secundário |
| `--orange` | `#EE6C42` | cor de destaque / botões / links ativos |
| `--orange-dark` | `#D85A32` | hover dos botões |
| `--gold` | `#F4B740` | estrelas de avaliação |
| `--white` | `#FFFFFF` | cartões |

## Tipografia e escala
- Títulos em `clamp()` para escalar fluidamente entre mobile e desktop
- Hierarquia: H1 (hero) → H2 (seções) → H3 (cartões) → corpo (Inter 400/500)

## Animações e efeitos implementados
- **Barra de progresso de leitura** no topo da página, ligada ao scroll
- **Cabeçalho fixo (sticky)** que ganha sombra e reduz o padding ao rolar
- **Menu mobile (hambúrguer)** com painel deslizante e transição suave
- **Scroll reveal**: elementos aparecem com fade + translação ao entrar na tela (`IntersectionObserver`), com atrasos escalonados entre cartões
- **Avião animado** seguindo uma trajetória curva pontilhada (`offset-path`), em loop infinito — referência direta ao ícone de avião do design original
- **Flutuação suave (floaty)** nas fotos do herói, com fases diferentes para dar profundidade
- **Selo giratório** (badge circular) em rotação lenta contínua
- **Traço do sublinhado** da palavra "Escondidas" desenhado com animação de `stroke-dashoffset`
- **Zoom suave nas imagens** ao passar o mouse (cartões de destino, histórias, destaques)
- **Botões com efeito ripple** ao clicar e elevação (`translateY`) no hover
- **Ícones com micro-interação**: rotação/escala no hover (menu, redes sociais, curtir)
- **Curtir destino**: coração preenche com animação de "pulso" ao clicar
- **Estrelas com efeito cintilante** ao passar o mouse no depoimento
- **Botão de play com pulso (ping)** contínuo ao redor do ícone
- **Carrossel automático de pontos** nos destaques de viajantes
- **Formulário de newsletter** com mensagem de confirmação animada
- **Botão "voltar ao topo"** que aparece após rolar a página
- **Rolagem suave** entre âncoras internas
- Respeita `prefers-reduced-motion` para usuários sensíveis a movimento

## Responsividade
Breakpoints principais: `1080px`, `900px` (menu vira hambúrguer), `640px` e `420px`, testados para celular, tablet e desktop, com grids que se reorganizam (4 → 2 → 1 colunas) e tipografia fluida via `clamp()`.

## Tradução
Todo o conteúdo textual do print de referência (menu, hero, destinos, histórias, depoimentos, newsletter e rodapé) foi traduzido para **português do Brasil**, mantendo o tom da marca.