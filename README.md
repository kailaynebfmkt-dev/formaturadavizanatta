# Convite Digital: Formatura Davi Zanatta

Convite interativo em React + Vite + Framer Motion, pensado primeiro para celular (compartilhado pelo WhatsApp).

## Rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/
```

## Estrutura

- `src/lib/constants.js`: todos os dados do convite (nome, data, horário, local, link do WhatsApp, foto).
- `src/lib/music.js`: trilha instrumental (caixa de música em valsa) sintetizada com Web Audio. Sem arquivo de áudio; só toca após o toque no botão de som.
- `src/components/`: Intro (cortinas), Hero, PhotoFrame, Invitation, Details, RsvpButton, Finale, GoldDust (partículas), Confetti, SoundToggle, Ornaments, Reveal.
- `public/img/`: foto do Davi em WebP (480, 800 e 1066 px) e `og.jpg` (prévia de compartilhamento). Original em `source/`.

## Pendência

- A imagem de prévia (`og:image`) usa caminho relativo. Depois de publicar, troque em `index.html` pela URL completa do site (ex.: `https://SEU-DOMINIO/img/og.jpg`) para a prévia aparecer no WhatsApp.

## Acessibilidade

Respeita `prefers-reduced-motion` (sem abertura animada, sem parallax, sem confetes em movimento).
