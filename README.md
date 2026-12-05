# Interactive Developer Office

Portfólio 3D pessoal — protótipo inicial em Next.js, TypeScript e Three.js puro.

## Executar localmente

Recomendado Node.js 22 LTS.

```bash
npm install
npm run dev
```

Acesse http://localhost:3000. Para validar: `npm run check`, `npm test`, `npm run build`.

Opcional: copie `.env.example` para `.env.local` e preencha GITHUB_USERNAME. Não publique tokens.

## Onde alterar

| Arquivo | Responsabilidade |
|---|---|
| src/config/office-layout.json | Coordenadas, dimensões, hierarquia, materiais |
| src/experience/models.ts | Geometria procedural de cada objeto |
| src/experience/engine.ts | Renderização, câmera, luz e picking |
| src/components/Office.tsx | Interface, ações, terminal, som e conteúdo |
| src/content/profile.ts | Projetos, currículo e informações pessoais |
| src/app/globals.css | Design da interface e mobile |
| docs/references/ | Imagens aprovadas |
| docs/IMPLEMENTATION_STATUS.md | O que está pronto, limitações e próximos passos |

## Documentação

Todos os documentos originais estão em `docs/`. Leia `AGENTS.md` antes de usar um agente de código. O projeto é um ponto de partida funcional em código, ainda sem build ou validação visual executados neste ambiente por indisponibilidade de acesso ao npm. Não há necessidade de Blender para rodar a versão procedural inicial.

## Deploy com Docker

```bash
docker build -t portfolio-3d .
docker run -p 3000:3000 -e GITHUB_USERNAME=seu_usuario portfolio-3d
```

O build baixa as fontes do Google (precisa de rede). `GITHUB_TOKEN` é opcional e só vale no servidor (`-e GITHUB_TOKEN=...`); nunca vai para a imagem.
