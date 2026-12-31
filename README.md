# Site do Ninho

Site de apresentação do [Ninho](https://github.com/phmrmkv/Ninho), o servidor local gratuito e portátil para Windows. Endereço: https://ninho.phmr.com.br (português em `/`, inglês em `/en/` e espanhol em `/es/`).

Astro 7 (saída estática), Tailwind CSS 4, TypeScript estrito. Sem React: o pouco de interação (tema, menu, copiar comandos) é TypeScript puro em `src/scripts/interacoes.ts`.

## Rodar

```bash
npm install
npm run dev        # desenvolvimento
npm run check      # astro check (0 erros, 0 avisos, 0 dicas)
npm run build      # gera dist/
npm run preview    # serve dist/ na porta 4403
npm run marca      # refaz favicon-32, apple-touch-icon e og-image a partir de public/favicon.svg
```

## Como está organizado

- `src/dados/ninho.ts`: **versão do Ninho** (`VERSAO`, `DATA_VERSAO`), links de download e do repositório. Para atualizar o site numa nova versão, mude só `VERSAO` aqui (o texto do selo, o JSON-LD e a chamada final usam a constante). Os links `releases/latest/download/...` já apontam para a última release.
- `src/i18n/pt.ts`, `src/i18n/en.ts` e `src/i18n/es.ts`: todos os textos. As traduções precisam ter as mesmas chaves do português (o `astro check` acusa se faltar).
- `src/components/Pagina.astro`: a página inicial, usada pelos três idiomas. `Pagina404.astro` faz o mesmo para as três 404.
- `src/components/CreditoPHMR.astro`: crédito "Desenvolvido por PHMR Tech Solutions", com a prop `idioma` (`pt`, `en` ou `es`).
- `src/styles/global.css`: tokens de cor (claro e escuro), movimento e componentes. `docs/transicoes.md` explica as regras de movimento.
- `src/assets/capturas/`: capturas reais do repositório do Ninho (PNG originais; o Astro gera AVIF e WebP).
- `public/`: favicon (o `assets/ninho.svg` do Ninho, sem alteração), `og-image.jpg`, `robots.txt` e `.htaccess` (com regras locais de erro em `/en/` e `/es/`).
- `docs/fontes.md`: de onde vem cada afirmação do site e a lista "site atual → site novo".

## Identidade

Verde-água do logo do Ninho com castanho de galho como cor de apoio. A assinatura é a tabela de módulos do hero (HTML e CSS), rotulada "Ilustração", que acende em sequência como um "Ligar tudo"; com movimento reduzido ou sem JavaScript, mostra tudo aceso.

## Hospedagem

Site estático para a Hostinger (Apache). Publicar o conteúdo de `dist/`. O `.htaccess` força HTTPS e sem www, define cabeçalhos de segurança e cache e aponta `ErrorDocument 404` para `/404.html` (e para `/en/404.html` ou `/es/404.html` nas pastas de cada idioma).

## Pendências do conteúdo

- **Capturas e demonstração animada (`src/assets/capturas/`)**: hoje o site exibe as 7 capturas PNG da versão 0.5.0 (com aviso automático controlado por `CAPTURAS_VERSAO` em `src/dados/ninho.ts`). Para acoplar as novas mídias da v0.7.0 sem mexer nos componentes:
  1. Substitua os 7 PNGs em `src/assets/capturas/` mantendo os nomes (`painel.png`, `painel-claro.png`, `sites.png`, `portas.png`, `baixar-e-atualizar.png`, `verificar.png`, `boas-vindas.png`) e mude `CAPTURAS_VERSAO = VERSAO` em `src/dados/ninho.ts`.
  2. Opcionalmente, adicione `demo.webm` (e/ou `demo.mp4`, `demo.gif`) em `src/assets/capturas/` — a seção **Por dentro** renderiza automaticamente um player `<video>` acessível (ou `<img>` para GIF) respeitando `prefers-reduced-motion`.
  3. Opcionalmente, adicione `inicio.png` (ou `localhost.png`) em `src/assets/capturas/` — a captura da página inicial `http://localhost` entra automaticamente na galeria em PT, EN e ES.
- **WinGet**: hoje aparece em análise na Microsoft (PR #479913), sem instrução de instalação. Quando o pacote for aprovado, trocar o texto em `pacotes.winget` nos três dicionários e acrescentar `winget install Phmrmkv.Ninho`.
