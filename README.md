# Lucas Porto · Personal Trainer

Landing page em HTML/CSS/JS puro, sem framework e sem build step.

```
index.html   → estrutura e conteúdo (planos, preços, textos)
style.css    → visual (cores, fontes, animações, responsivo)
script.js    → link do WhatsApp, animações ao rolar, abas
.nojekyll    → diz ao GitHub Pages para servir os arquivos como estão
```

## Ver localmente

Abra o `index.html` no navegador, ou sirva a pasta:

```bash
python3 -m http.server 8000
```

e acesse http://localhost:8000.

## Publicar no GitHub Pages

O site é servido direto da raiz da branch `main`.

1. Envie os arquivos para o repositório (`git push origin main`).
2. No GitHub, abra **Settings → Pages** do repositório `raimedeiros/LucasPorto`.
3. Em **Build and deployment → Source**, escolha **Deploy from a branch**.
4. Em **Branch**, selecione `main` e a pasta `/ (root)`. Clique em **Save**.
5. Aguarde 1–2 minutos. O site fica em **https://raimedeiros.github.io/LucasPorto/**.

A cada novo `push` na `main`, o site é atualizado automaticamente.

> Domínio próprio: em **Settings → Pages → Custom domain**, informe o domínio e configure o DNS conforme a documentação do GitHub.

## Outras páginas

- **`bio/`** → link da bio do Instagram (`lucasporto.fit/bio/`): foto, logo e links para Personal Trainer, Velocity, grupo do Time do Porto e playlist no Spotify.
- **`velocity/`** → página da Velocity (bike indoor), com cores próprias em `assets/velocity.css`. Os botões do Time do Porto levam ao grupo do WhatsApp. Na galeria só a primeira foto está visível; as demais estão ocultas (`hidden`) até chegarem novas fotos.
- **`qr/`** → página com foto, logo e QR Code do grupo do Time do Porto (`assets/qr_time_do_porto.svg`). Se o link do grupo mudar, é preciso gerar um novo QR Code.
- **`privacidade/`** → política de privacidade e cookies, com botão para mudar a escolha.
- A bio, a página QR e a de privacidade usam `assets/links.css`, com as mesmas cores e fontes do site.

## Google Analytics e aviso de cookies

Todas as páginas carregam `assets/consent.js`, que mostra um aviso discreto de cookies. O Google Analytics (`G-3M9JLKCE6S`) é carregado assim que a página abre, antes da escolha; em **Recusar**, o GA é desligado na hora, os cookies `_ga` são apagados e ele não carrega mais nas próximas visitas. A escolha fica salva no navegador. Cliques em links de WhatsApp são registrados como evento `whatsapp_click` (com o plano, quando houver). Para trocar o ID, edite `GA_ID` no topo do arquivo.

## Onde editar

- **WhatsApp (número e mensagens):** `assets/wa.js`. Para dificultar robôs de spam, o número não aparece no HTML: fica invertido e em pedaços em `PARTS` e o link só é montado no clique. Links de WhatsApp usam a classe `js-wa`; o `href` no HTML aponta para o Instagram como fallback sem JavaScript.
- **Preços e planos:** direto no `index.html`, nas seções `#consultoria-online` e `#planos-mensais` (acompanhamento mensal).
- **Cores e fontes:** variáveis no início do `style.css` (`:root`).
- **Cache:** ao alterar `style.css`, `script.js` ou as imagens em `assets/`, aumente o número em `?v=` nos links do `index.html` (ex.: `style.css?v=3`). Sem isso, navegadores podem continuar usando o arquivo antigo e a página aparece com estilos quebrados.
- **Logo e fotos:** `assets/logo.svg` (topo e rodapé). Fotos do Lucas: originais em `assets/lucas_personal.JPG` e `assets/lucas_velocity.JPG` (2000×3000); o site usa recortes quadrados de 800px (`lucas_personal_avatar.jpg` no site e na bio, `lucas_velocity_avatar.jpg` na Velocity). Ao trocar uma foto, gere o recorte de novo e aumente o `?v=`.
- **Mensagem do WhatsApp por plano:** cada botão de plano tem um `data-plan` no `index.html`; o texto base fica em `PLAN_MESSAGE` no `assets/wa.js`.
