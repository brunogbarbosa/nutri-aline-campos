# Aline Campos | Nutricionista em Curitiba

Site editorial de Aline Campos (@nutrialinecampos), desenvolvido em Next.js (App Router), React e TypeScript a partir do template Editorial Oliva Premium. A página apresenta a abordagem de nutrição comportamental e emagrecimento sem culpa, o processo de agendamento, respostas a dúvidas e acesso ao WhatsApp. Consultas presenciais em Curitiba/PR e online.

## Desenvolvimento

```bash
npm ci
npm run dev
```

## Build e verificação

```bash
npm run build
npm run typecheck
```

O workflow `.github/workflows/verify.yml` roda build, typecheck e validação de interface (Chromium + axe) no GitHub Actions a cada push.

## Deploy na Vercel

1. Importe este repositório na Vercel (framework detectado: Next.js, ver `vercel.json`).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL` com a URL pública final (usada em metadados/Open Graph).
3. Deploy automático a cada push na branch principal.

## Dados e pendências

- WhatsApp de agendamento: +55 (41) 99290-7788 (link público da bio do Instagram).
- Paleta extraída das fotos da profissional (azul-marinho, verde escuro e bege) — interpretação visual, não é identidade oficial dela.
- Monograma "AC" criado para este site; substituir pelo logo oficial se ela tiver um.
- Sem imagem OG por padrão (padrão do template); adicionar se solicitado.
- Confirmar com a profissional: CRN, endereço do consultório e textos antes da divulgação oficial.
