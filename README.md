# Connect Stack

Landing institucional da Connect Stack — presença digital conectada para PME.

**Tagline:** Três pacotes. Uma entrega. / Three packages. One delivery.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- `next-intl` (PT default + EN)
- CTA único: WhatsApp

## Como rodar

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) (PT).  
Inglês: [http://localhost:3000/en](http://localhost:3000/en).

Produção local:

```bash
npm run build
npm start
```

## Estrutura principal

| Caminho | Conteúdo |
|---------|----------|
| `src/app/[locale]/` | Layout e landing i18n |
| `src/components/landing/` | Seções da landing |
| `src/components/ui/` | WhatsApp button, locale switcher |
| `src/lib/` | Pacotes, WhatsApp helpers |
| `src/i18n/` | Routing / request next-intl |
| `messages/pt.json` · `messages/en.json` | Copy PT/EN |

## Pacotes (promo lançamento)

| Pacote | Cheio | Promo |
|--------|------:|------:|
| Connect (Básico) | R$ 1.490 | R$ 200 |
| Connect+ (Completo) | R$ 3.490 | R$ 490 |
| Connect Pro (Avançado) | R$ 6.490 | R$ 990 |

WhatsApp: `+55 11 98513-5950`

## Pendências para publicar

- Domínio + DNS
- Logo / favicon finais da marca
- Repositório GitHub remoto (se ainda não existir)
- Deploy (ex.: Vercel) + variáveis se necessário
