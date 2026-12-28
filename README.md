# Vivace Joias

Site institucional em Next.js App Router, React, TypeScript, Tailwind CSS, Motion e Lucide. A marca usa a assinatura PNG fornecida, a paleta do briefing e as três fontes do manual, servidas localmente.

## Desenvolvimento

Requer Node.js 22 ou superior.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npx playwright install chromium
npm test
npm run build
npm start
```

O site roda em `http://localhost:3000`. Em uma máquina com Chrome instalado, defina `PLAYWRIGHT_CHANNEL=chrome` para usar esse navegador. Para testar um servidor já iniciado, informe `PLAYWRIGHT_BASE_URL`.

## Conteúdo e integrações

Copie `.env.example` para `.env.local` e configure as variáveis de acordo com o ambiente.

| Variável | Aplicação |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Domínio canônico HTTPS, sitemap e indexação. Sem domínio, a prévia fica fora do índice. |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Sobrescreve o perfil padrão `@vivacejoalheria`. |
| `RESEND_API_KEY` | Chave de envio do Resend, disponível somente no servidor. |
| `CONTACT_FROM_EMAIL` | Remetente autorizado no domínio verificado do Resend. Junto à chave, ativa o envio direto para o e-mail da Vivace. |

Sem Resend, o formulário validado abre o aplicativo de e-mail do visitante com a mensagem preenchida. Com Resend, o endpoint valida a origem, limita o corpo da requisição e usa uma chave de idempotência. Configure limitação de requisições do provedor de hospedagem para o endpoint `POST /api/contato` antes de ativar o envio público. Valide a entrega com as credenciais oficiais e revise o aviso de privacidade com o responsável da Vivace conforme os serviços usados na publicação. [Resend REST API](https://resend.com/features/email-api) · [Direitos do titular na ANPD](https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados)

Edite a identificação, a localização e os canais da empresa em `lib/brand.ts`. Edite coleções e joias em `lib/catalog.ts`, que centraliza os tipos, as fotos, as categorias e a relação entre as peças. Esse módulo é o ponto de adaptação para um CMS. Se a fonte de dados mudar, alinhe a geração estática e o sitemap à estratégia de publicação do CMS. [Rotas estáticas no App Router](https://nextjs.org/docs/app/api-reference/functions/generate-static-params)

A landing mostra um mapa interativo da Rua Augusto Maynard, 104, Centro, Itabaiana–SE, com carregamento tardio e botão de rota. Os botões de WhatsApp levam ao Linktree da Vivace para escolher uma consultora. [Linktree da Vivace](https://linktr.ee/vivacejoalheria) · [Cadastro comercial](https://www.solutudo.com.br/empresas/se/itabaiana/joias-e-bijouterias/vivace-joias-ltda-28271876)

A galeria da página inicial apresenta ouro 18k, prata e semijoias importadas e nacionais. A foto de ouro vem do portfólio da Vivace, e as demais imagens são ilustrativas. O guia e a consultoria usam as linhas em `lib/boutique.ts` para sugerir peças de acordo com as preferências selecionadas. O portfólio usa registros fornecidos pela própria Vivace e catalogados em `lib/projects.ts`. As imagens em `public/images/projetos/` preservam os materiais originais em recortes WebP da fotografia e dos quadros dos vídeos anexados. [Instagram da Vivace](https://www.instagram.com/vivacejoalheria/)

Coleções e peças de referência estão marcadas com `editorial: true`, recebem aviso nas páginas e ficam fora do sitemap. Para colocar produtos reais no ar, substitua referências, fotos, descrições e especificações e remova a marcação editorial. Preencha `price` somente com o valor confirmado pela Vivace. O sitemap, o Open Graph e os dados estruturados usam o domínio configurado. [Metadados no App Router](https://nextjs.org/docs/app/getting-started/metadata-and-og-images)

## Imagens

A assinatura em `public/images/logo.png` vem de `IMG_0378.PNG`, com recorte da margem transparente. O ícone em `app/icon.png` usa um recorte do V da mesma assinatura.

As fotografias provisórias foram criadas com a ferramenta de geração de imagens integrada do Codex e estão em `public/images/`. As imagens `*-detalhe.webp` são recortes ampliados das respectivas imagens principais. Substitua por vistas reais do mesmo produto.

| Arquivo | Direção usada na geração |
| --- | --- |
| `hero.webp`, `hero-mobile.webp`, `social.jpg` | Editorial de joalheria em luz quente, retrato feminino à direita com brinco escultural e sombra escura à esquerda. |
| `colecao-essencia.webp`, `colecao-luz.webp` | Díptico com macro de anel em calcário e pingente delicado junto à pele. |
| `colecao-vinculos.webp` | Duas alianças polidas sobre tecido marfim sob luz de janela. |
| `story.webp` | Retrato íntimo à janela, com anel escultural, brinco e camisa de linho. |
| Fotos individuais de peças | Grade fotográfica de seis peças douradas, fundo mineral marfim, luz suave e enquadramentos consistentes. |
| `boutique-hero.webp`, `boutique-hero-mobile.webp`, `boutique-social.jpg` | Retrato editorial com anel de pedra verde e pulseiras clássicas, luz quente lateral e fundo escuro. A versão móvel prioriza a mão e o pulso. |
| `editorial-formatura.webp`, `editorial-pulseiras.webp`, `editorial-prata.webp` | Tríptico de macrofotografia com anel de formatura em camurça, pulseiras clássicas em seda e joias prateadas em pedra escura. |

## Manual de aplicação digital

O [manual em PDF](output/pdf/Vivace-Manual-de-Marca-Digital.pdf) é um guia de uso interno derivado do material recebido e do briefing. A fonte editável está em [docs/manual-vivace.html](docs/manual-vivace.html). Para exportar novamente, execute `npm run manual` com um Chromium do Playwright instalado ou use a variável de navegador descrita acima.
