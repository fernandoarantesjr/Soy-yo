# Soy Yo — landing page

Landing em espanhol para a **Soy Yo** (@soyyopy), loja de remeras personalizadas,
suvenires e recuerdos em Encarnación, Paraguai.

A página existe para duas coisas: **a loja ser achada no Google** e a pessoa saber
onde ela fica e o que ela vende. A venda acontece no WhatsApp, no Instagram e no
Facebook — não aqui dentro. Isso é decisão da loja, e está explicado em
[Como as categorias estão montadas](#como-as-categorias-estão-montadas).

## Rodar

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # build de produção
```

## O que precisa ser preenchido antes de publicar

Tudo está em [`content/site.ts`](content/site.ts), marcado com `⚠️ PENDIENTE`:

| O quê | Onde | Observação |
|---|---|---|
| **Número do WhatsApp** | `site.whatsapp` | Formato internacional, só dígitos. `0983 123 456` → `"595983123456"`. Sem isso **nenhum botão funciona**. |
| **Link do Google Maps** | `site.mapsUrl` / `site.mapsEmbedUrl` | Se a loja tiver ficha no Google Business, pegar o link em Compartilhar → Copiar vínculo (e "Insertar un mapa" pro embed). Com o endereço sozinho o mapa centraliza o bairro, mas não crava o pin. |
| **Domínio** | variável `NEXT_PUBLIC_SITE_URL` na Vercel | De onde saem o canonical, os `hreflang` das quatro versões de cada página, o sitemap e o card de preview do WhatsApp. **Enquanto não estiver setada, `app/robots.ts` bloqueia os buscadores** — é de propósito, pra não indexar o site num domínio errado. É variável de build: mudou, precisa redeploy. |
| **Logo em alta** | `public/img/logo.jpg` | O atual veio do Instagram e só tem 150×150. Trocar por PNG/SVG com fundo transparente. |
| **Link do Facebook** | `site.facebook` | Enquanto estiver vazio, o botão do Facebook **não aparece em lugar nenhum** — de propósito: melhor um canal a menos que um link quebrado. |

As duas fotos do topo já chegaram: a fachada é `public/img/fachada.webp` e o
interior é o vídeo `public/video/tienda.mp4`, em loop e mudo, que a loja mandou.
Se faltar qualquer uma das duas, no lugar aparece um marcador tracejado — visível
de propósito, pra ninguém achar que o site está quebrado.

## Como as categorias estão montadas

O site **não é uma loja online**. Ele mostra que tipo de coisa a Soy Yo vende e
manda a pessoa pros canais onde a loja atende de verdade.

A decisão é da cliente e o motivo dela é bom: o estoque muda toda semana ("essa
loucura de fornecedor", nas palavras dela), e catálogo com preço dentro do site
vira obrigação de atualizar. No Instagram, no Facebook e no catálogo do WhatsApp
ela mexe sozinha, quando quiser.

Então:

- **A portada segue a planta que ela desenhou à mão**: faixa com as duas fotos da
  loja, menu vertical à esquerda, e no centro uma fileira de pictogramas rotulados.
- **Cada categoria é uma rota de verdade** — `/categoria/gorras`, `/categoria/remeras` —
  gerada no build, com título e descrição próprios e entrada no sitemap.
- **Nada tem preço nem botão de compra.** Todo caminho termina em WhatsApp,
  Instagram ou Facebook, e o bloco `CanalesCatalogo` repete isso no fim de cada
  categoria.
- **Cada categoria tem um "Consultar"** que abre o WhatsApp já dizendo qual é.

A referência é dela: **riocopamoda.com.br**, loja de souvenirs em Copacabana —
mesmo negócio, mesmo modelo. Categorias com nome, uma linha de descrição e botão
CONSULTAR, nenhum preço, um bloco longo de texto com as palavras de busca e as
avaliações do Google em destaque. O que ainda falta copiar de lá são as
avaliações, que dependem da ficha no Google que ela não criou.

### As oito categorias são as do letreiro

Não foram escolhidas por nós. **São as oito pintadas na fachada da loja**, na
mesma ordem e com os mesmos nomes: camisetas, gorras, llaveros, pines, cerámica,
arte ñandutí, banderas e aromaterapia paraguaya. O letreiro é a fonte — a loja já
tinha decidido como cada coisa se chama e com que desenho se representa.

Os pictogramas de `components/iconsCategorias.tsx` são cópia dos do letreiro, e a
fileira na portada é montada igual: traço dourado, filetes finos separando, nome
em versalitas embaixo.

### Ícone em vez de foto na portada

A fileira é de pictogramas, não de fotos, e isso não é só estética: com ícone,
**categoria sem foto deixa de ser categoria vazia**. Todas pesam igual, a foto tem
seu momento dentro da categoria, e dá pra publicar as 8 em vez de só as 3 que têm
foto. São 8 endereços que o Google acha em vez de 3 — e achar no Google é o
objetivo dela.

### Não há barra de navegação

O menu é uma **coluna fixa à esquerda que acompanha o site inteiro** — portada e
categorias —, por isso mora em `app/layout.tsx` e não dentro de cada página. É
como está no desenho: a lista ao lado de tudo, não de uma seção.

No topo sobrou uma coisa só, **"Hacer un pedido"**, flutuando à direita. Não há
navbar, e o botão flutuante de WhatsApp saiu junto: com o botão sempre visível no
alto, eram dois atalhos para o mesmo lugar.

Abaixo de `lg` não há coluna — a mesma lista abre pela barra de cima.

### A página é curta de propósito

A cliente pediu "simples e estático", e a planta dela tem quatro blocos: as fotos
da loja, o menu com as categorias, onde estamos com o mapa, e o contato. É isso
que `app/page.tsx` monta, mais um bloco de texto corrido (`NuestraTienda`) que não
está no desenho mas fica porque é o que alimenta a busca.

Saíram no caminho: a faixa de palavras rolando, a seção de fechamento e o vídeo da
Costanera que rodava atrás do hero — esse último porque o vídeo do interior da
loja passou a contar a mesma coisa, só que sobre a loja. O arquivo continua em
`public/video/` se um dia voltar.

### Por que rota e não modal

A versão anterior abria a peça num `<dialog>`. Modal não tem URL, então o Google
nunca via o que havia lá dentro. Como o objetivo declarado da loja é **ser achada
na busca**, cada categoria precisa ser endereçável: é a diferença entre ter uma
URL pra "llaveros de cuero del Paraguay" e não ter nenhuma.

Não dá pra usar `dynamicParams = false` nessas rotas — o Next recusa quando
`cacheComponents` está ligado no `next.config.ts`. Quem garante o 404 é o
`notFound()` dentro da página.

### Por que não há preço

Houve preço no card, no carrossel e no detalhe, com os valores confirmados como
**preço de venda** em 02/12/2026 (a dúvida era legítima: `275.600` e `112.500` não
parecem número de etiqueta). Saíram no mesmo dia, junto com a venda por peça,
quando a cliente explicou o modelo dela. Os valores continuam no commit `aa28c72`
se algum dia precisarem voltar.

## Quatro idiomas

Espanhol, **português do Brasil, inglês e alemão**. A loja fica na fronteira:
boa parte de quem compra souvenir em Encarnación atravessa a ponte, e o Paraguai
tem colônia e turismo alemão.

Não é só tradução. O objetivo da loja é aparecer na busca, e **busca é por
idioma** — um brasileiro procura "lembrancinhas Paraguai", não "souvenirs
Paraguay". Por isso cada idioma tem URL própria, com título, descrição e
`hreflang` próprios.

- **As URLs levam prefixo**: `/es`, `/pt`, `/en`, `/de`. O domínio puro
  redireciona pro espanhol, com 307 e não 308 — um 308 fica gravado no navegador
  de quem visitou e amarraria a raiz pra sempre.
- **Os slugs são os mesmos nos quatro**: `/de/categoria/gorras`. O seletor troca
  só o primeiro segmento, então quem está numa categoria continua nela ao trocar
  de idioma. Se um dia os slugs forem traduzidos, o seletor precisa de um mapa.
- **O layout raiz mora em `app/[lang]/layout.tsx`**, dentro do segmento dinâmico.
  O Next permite, e é a única forma de o `<html lang>` mudar por idioma.
- `sitemap.ts` e `robots.ts` ficam fora do `[lang]`, porque respondem em
  `/sitemap.xml` e `/robots.txt`.
- As rotas declaram `export const instant = false`. Elas leem `params` pra saber
  o idioma e, com `cacheComponents` ligado, o Next avisa que isso impede o shell
  instantâneo. Como tudo é gerado no build, bloquear é o certo — e some o aviso.

### Mexer nos textos

Tudo está em `content/i18n/`, um arquivo por idioma, todos tipados como
`Diccionario`. **Se faltar uma chave em qualquer idioma, o build quebra** — é a
rede que evita tradução pela metade sem ninguém perceber.

Os textos guardam buracos no formato `{nome}` em vez de funções, pra o
dicionário continuar sendo dado puro: dá pra ler, comparar e mandar traduzir sem
olhar código. Quem preenche é o `fmt()`.

`content/categorias.ts` ficou só com o que não tem idioma: slug, pictograma e
fotos. `content/site.ts`, só com endereço, links e as horas em número.

**O alemão e o inglês foram escritos aqui, em registro curto.** Antes de
publicar vale um nativo ler — principalmente o alemão, que é mais comprido e é
onde o layout aperta.

A mensagem do WhatsApp sai no idioma de quem está lendo. Além de soar natural,
avisa a loja em que língua a pessoa fala antes da primeira resposta. **Vale
confirmar com a loja se eles atendem em inglês e alemão.**

## Trocar fotos e categorias

Tudo está em [`content/categorias.ts`](content/categorias.ts). Cada categoria:

```ts
{
  slug: "ceramica",          // vira a URL /categoria/ceramica — não mudar depois de publicado
  nombre: "Cerámica",        // o do menu e o do ícone
  titulo: "Cerámica y guampas paraguayas",  // o <title>, o que o Google lê
  descripcion: "Uma frase. Vira a meta description e o texto da página.",
  blurb: "Uma linha curta pro card.",
  icono: "ceramica",         // qual pictograma, de components/iconsCategorias.tsx
  fotos: ["/img/recorte/ceramica/1.webp"],  // a primeira é a capa; pode ser []
  activa: true,
}
```

**A ordem da lista é a do desenho dela**, não é alfabética: Remeras, Llaveros,
Gorras, Banderas, Cerámica, Artesanía, Regalos, Aromaterapia. É a ordem em que
aparecem o menu lateral e os ícones.

**`fotos: []` é legítimo.** A categoria tem página do mesmo jeito, com o
pictograma grande, a descrição e o botão de consultar. Quatro estão assim hoje:
`banderas`, `ceramica`, `regalos` e `aromaterapia` — quando as fotos chegarem é
só preencher `fotos`. Quem some de verdade é `activa: false`: aí não gera rota,
não entra no menu nem no sitemap.

Ainda sem lugar definido: materas (6 fotos), ecobags (7) e porta-llaves de parede
(6). Estão recortadas e prontas em `public/img/recorte/`, mas nenhuma das três
aparece no menu que a loja desenhou — falta a loja dizer se viram categoria
própria ou entram dentro de outra.

### As fotos são recortadas

A cliente reclamou que o fundo das fotos era a mesa da loja. As de
`public/img/recorte/` são as mesmas de `public/img/`, com o fundo removido e a
peça centralizada sobre transparência. Os originais ficam no repositório.

O recorte roda local, com o Vision da Apple — o mesmo motor do "arrastar o objeto
da foto" do iPhone. Não precisa de serviço pago e a foto não sai da máquina. O
miolo é `VNGenerateForegroundInstanceMaskRequest` + `CIFilter.blendWithMask`,
depois corte da margem transparente, enquadramento quadrado e
`cwebp -q 82 -alpha_q 95`. Rodou nas 40 fotos sem nenhuma falha.

Por serem transparentes, essas fotos vão com `object-contain`, **nunca**
`object-cover`: recortar uma peça já recortada corta a alça ou a aba.

### Otimizar as fotos antes de subir

As fotos de celular vêm com 3–4 mil pixels e vários MB. Converter pra WebP:

```bash
cwebp -q 82 -resize 1000 0 foto-original.jpg -o public/img/nome-da-peca.webp
```

### Imagem de preview do WhatsApp

É a `public/og.jpg`, **1200×630 e em JPEG** — o card de link do WhatsApp e do Facebook
não renderiza WebP. Se trocar, manter o formato e o tamanho.

## Deploy

Projeto Next.js estático, sem banco e sem variável obrigatória. Sobe na Vercel
apontando pro repositório, ou em qualquer host que rode Node.

## Estrutura

```
app/
  [lang]/
    layout.tsx          SEO por idioma, fontes, dados estruturados, <html lang>
    page.tsx            a portada
    categoria/[slug]/   uma página estática por categoria e por idioma
  robots.ts, sitemap.ts (fora do [lang], de propósito)
components/
  Header                navbar-ilha + menu de categorias no mobile
  Sidebar               a coluna fixa com o menu, em todo o site (vem do layout)
  SelectorIdioma        ES/PT/EN/DE, trocando só o primeiro segmento da URL
  Hero                  as duas fotos da loja, o título e a faixa de letreiro
  FotosTienda           fachada (foto) e interior (vídeo), com marcador no que faltar
  Categorias            o bloco do desenho com a fileira de ícones
  IconosCategorias      a fileira igual à do letreiro da loja
  iconsCategorias       os 8 pictogramas, copiados do letreiro
  Galeria               as fotos de uma categoria (setas, teclado, miniaturas)
  NuestraTienda         o texto corrido com as palavras de busca
  CanalesCatalogo       "o catálogo do dia está nas redes" — WhatsApp/IG/FB
  Contacto              os três canais em ícones redondos
  Visitanos, Cierre, Footer, WhatsAppFab
  Reveal                aparição suave ao entrar na tela
content/site.ts         telefone, endereço, horários, links   ← o que mais muda
content/categorias.ts   slugs, pictogramas e fotos
content/i18n/           os textos, um arquivo por idioma      ← o que mais muda
lib/hreflang.ts         o mapa de alternates de cada rota
lib/whatsapp.ts         monta os links wa.me com a mensagem pronta
public/img/             as fotos originais
public/img/recorte/     as mesmas, com o fundo removido       ← é o que o site usa
```

## Detalhes que não são óbvios

- **Fotos do Instagram**: as atuais foram baixadas do @soyyopy como provisórias. Os
  originais em resolução cheia estão fora do repositório — vale guardá-los em outro lugar.
- **Uma foto do perfil era gerada por IA** (tinha marca d'água do KlingAI) e foi descartada
  de propósito. Não usar.
- **A loja não faz peças personalizadas.** A bio do Instagram diz "Remeras
  personalizadas", mas é propaganda de catálogo, não de encomenda. Existiu uma seção
  "Tu idea, estampada en una remera" que foi removida por isso. Não reintroduzir.
- **Duas fotos estão no repositório sem uso:** `hero.webp` (as remeras no balcão, que
  era o fundo do hero antes de virar degradê — segue sendo a origem do `og.jpg`) e
  `tienda.webp` (interior da loja, com o logo queimado no meio da imagem). Ficaram
  guardadas de propósito: os originais em resolução cheia estão fora do repositório.
- **`cacheComponents` está ligado** no `next.config.ts`. Isso quebra qualquer `new Date()`
  renderizado no servidor — foi por isso que o ano saiu do rodapé.
- As animações respeitam `prefers-reduced-motion`: quem pediu menos movimento no sistema
  vê a página parada.
- **O efeito de foco da vitrine** (passar o mouse numa peça desfoca as outras) só liga a
  partir de `lg`. No celular não existe hover, e o blur custaria GPU à toa.
- **A marca grande do rodapé** é decorativa (`aria-hidden`), por isso o nome da loja
  continua no logo e no `<title>`.
- **O carrossel renderiza a lista três vezes** e começa no bloco do meio: é o que dá o
  loop sem fim nos dois sentidos. Só o bloco do meio existe pro leitor de tela e pro Tab;
  as cópias são `aria-hidden`.
- **A classe `.no-scrollbar` é CSS puro**, não um `@utility` do Tailwind. Como `@utility`
  a regra simplesmente não era gerada e a barra de rolagem aparecia embaixo do carrossel.

## Tema claro e escuro

**O escuro é o padrão** (decisão provisória, de 01/12/2026). Quem abre o site pela
primeira vez vê escuro, mesmo que o sistema operacional dele prefira claro — de
propósito: o site não lê `prefers-color-scheme` em lugar nenhum. O claro só entra
quando a pessoa aperta o botão no cabeçalho, e aí a escolha fica guardada no
navegador dela.

Para inverter de novo, são três lugares e mais nenhum:

1. `app/globals.css` — trocar os seletores dos dois blocos de variáveis
   (`:root` carrega o padrão, `:root[data-theme="..."]` carrega a exceção);
2. `app/layout.tsx` — o `data-theme` inicial no `<html>` e o `themeColor`;
3. `app/layout.tsx` — o valor que o script procura no `localStorage`.

Como funciona:

- O tema vive no atributo `data-theme` do `<html>`.
- Todas as cores são variáveis em `app/globals.css`: um bloco `:root` (escuro, o
  padrão) e um `:root[data-theme="light"]`. **Para mudar uma cor, mexa lá e em mais
  lugar nenhum.**
- O `@theme inline` faz as utilidades do Tailwind apontarem para a variável em vez de
  copiarem o valor. É o que permite trocar de tema sem recompilar.
- `dark:` foi redefinido com `@custom-variant` para valer em tudo que **não** esteja
  marcado como claro — assim continua certo mesmo que o atributo falte.
- Um script síncrono no `<head>` aplica o tema guardado **antes da primeira pintura**.
  Sem ele, quem escolheu claro veria um quadro escuro antes de virar.

Os tokens são semânticos, não literais: `bg`, `bg-soft`, `surface`, `fg`, `line`,
`overlay`, `gold`, `gold-fill`. Nada de `bg-ink` ou `text-cream` — esses nomes
mentiam assim que o tema virava.

Duas coisas de propósito **não** seguem o tema:

- **O véu atrás do nome no carrossel é escuro sempre.** O texto fica em cima da foto,
  e texto claro sobre escuro é o que se lê em cima de qualquer imagem. Seguir o tema
  deixava uma lavagem branca na peça.
- **O dourado de preenchimento dos botões** é o mesmo nos dois temas: é a assinatura
  da marca. O que muda é o dourado de *texto*, que no claro precisa escurecer
  (`#806120`) para não sumir no branco.

### Contraste

Conferido à mão, compondo a transparência (ferramenta automática que trata `rgba`
como opaco dá número errado):

| | claro | escuro |
|---|---|---|
| texto no fundo | 18:1 | 17:1 |
| dourado de texto | 5,0:1 | 8,3:1 |
| texto no botão dourado | 7,8:1 | 7,8:1 |
| rótulos pequenos (60%) | 4,7:1 | 4,8:1 |

Os rótulos estavam a 40% de opacidade, o que dava 2,98:1 no claro — abaixo do mínimo.
Subiram para 60%.

## O vídeo do hero

É a **Costanera de Encarnación** ao pôr do sol, vista de drone — a praia da cidade,
a mesma que os chaveiros de couro deles estampam.

O original tinha **130 MB** (4K, 30s, 34 Mbps) e não podia ir para a web de jeito
nenhum. O que está no repositório é o clipe **inteiro**, recodificado:

| arquivo | tamanho | quando |
|---|---|---|
| `costanera-1920.mp4` | 2,6 MB | telas de 768px para cima |
| `costanera-1280.mp4` | 1,0 MB | abaixo de 768px |
| `costanera-poster.webp` | 130 KB | fundo imediato e base da dissolução |

Decisões que não são óbvias:

- **O loop é suavizado por opacidade, não por corte.** O clipe roda inteiro e
  recomeça; a opacidade do vídeo sobe nos primeiros 1,4s e desce nos últimos 1,4s,
  dissolvendo contra o cartaz que fica por baixo. Sem isso a volta dava um salto.
- **O cartaz é o PRIMEIRO quadro do clipe.** É o que faz a entrada ser
  imperceptível (o quadro de baixo é igual ao que entra) e deixa só a saída fazendo
  dissolução de verdade, que é justamente o ponto que precisava ser suavizado.
- **O fade é desenhado em `requestAnimationFrame`**, lendo `currentTime`, e para
  quando o hero sai da tela. Em CSS a animação acumularia desvio em relação ao
  vídeo ao longo das voltas.
- **O vídeo só começa a baixar quando o navegador fica ocioso**
  (`requestIdleCallback`), para não competir com o primeiro desenho da página.
- **Quem pediu menos movimento no sistema, ou está com economia de dados ligada,
  não baixa vídeo nenhum** — fica no cartaz de 130 KB.
- **A opacidade geral vem do tema** (`--video-opacity`): 24% no claro, 30% no escuro.
- O letreiro do pé e o botão vazado ganharam fundo próprio. Sem isso o vídeo passava
  por trás do endereço e o "Escribinos" sumia.

Para trocar o vídeo:

```bash
ffmpeg -i original.mp4 -an -vf "scale=1920:-2,fps=24" -c:v libx264 -crf 36 -preset slow -pix_fmt yuv420p -movflags +faststart costanera-1920.mp4
```

E o cartaz tem de ser o primeiro quadro desse arquivo, senão a entrada do loop
deixa de ser invisível:

```bash
ffmpeg -i costanera-1920.mp4 -vframes 1 -vf "scale=1600:-2" primeiro.png
cwebp -q 72 primeiro.png -o costanera-poster.webp
```

## O hero

É o que a loja desenhou, nessa ordem: as duas fotos do local, o nome, o que o
local é, e as três frases dela, uma embaixo da outra.

- **As duas fotos abrem a página.** Fachada à esquerda, vídeo do interior à
  direita. Quadros quadrados porque a foto da fachada é quadrada — em 4:3 o
  `object-cover` comia a borda do letreiro, que é o que menos pode sumir.
- **O título é modesto de propósito.** Houve aqui um título de cartaz em três
  linhas que subiam atrás de uma máscara, com a escala calculada nas métricas da
  Archivo. Saiu: a loja pediu "simples e estático", e o papel dela tem um nome e
  três frases, não um pôster. Está no histórico do git se um dia voltar.
- **O fundo é textura e uma luz só, fora de eixo.** Nada que se mexa. Antes rodava
  um vídeo da Costanera aqui atrás; saiu quando chegou o vídeo do interior, que
  conta algo da loja em vez da cidade.
- **Faixa de letreiro colada no pé da seção**, de ponta a ponta, dividida por fios
  — endereço, horário e Instagram. É a placa da loja, não um cartão flutuando.

## Tipografia: duas fontes e um contraste

- **Archivo** — só os títulos, sempre em peso pesado (700–900) e com entrelinha e
  espaçamento negativos. É o que dá o impacto.
- **Inter** — todo o resto. Peso leve (300) só nos parágrafos grandes; nos textos
  pequenos fica normal, porque peso fino em fundo escuro some.

O desenho é o **contraste entre as duas**, não o desenho das letras: "Soy Yo" em
Archivo extrabold e "Tienda de souvenirs en Encarnación" em Archivo leve dourado,
logo abaixo.

Houve uma versão com Playfair Display (serifada) que foi recusada por parecer antiquada.
Se for trocar de novo: nada de serifada, nada de script, no máximo duas famílias.

## Por que quase não há desfoque na página

Houve uma versão com desfoque em camadas (`backdrop-filter`) nas pontas do carrossel, da
faixa dourada e sobre a foto de cada card, mais `filter: blur()` no efeito de foco da
vitrine. Ficava bonito parado e **travava ao rolar e ao passar o mouse**: eram 95 camadas
de `backdrop-filter`, e cada uma obriga o navegador a recompor o fundo inteiro a cada
quadro. Hoje sobraram 3 (a pílula do cabeçalho, o painel do hero e a etiqueta dourada),
e o resto é degradê comum. Medido com `PerformanceObserver`: **zero tarefas longas**
rolando e passando o mouse, pior quadro de 18 ms.

Pelo mesmo motivo:

- o efeito de foco da vitrine mexe **só na opacidade**, nunca em `filter`;
- as transições são de propriedades nomeadas, nunca `transition-all` em elemento grande
  (ela animava também a sombra, que obriga a redesenhar);
- o brilho do arco na seção de fecho é degradê puro, sem `blur()`;
- o grão das fotos saiu do `mix-blend-mode` e ficou só em opacidade;
- o carrossel para de andar quando sai da tela.

Se for mexer: medir antes e depois, não confiar no olho.
