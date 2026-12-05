# Roadmap de implementação

Nenhuma fase de código está concluída nesta entrega. Execute uma fase por vez e valide o gate antes de avançar. Todos os RF-01–20 permanecem no escopo.

## F1 — Fundação
- [ ] Inicializar Next.js App Router, TypeScript strict, npm e dependências da arquitetura; registrar lockfile.
- [ ] Validar layout, tipos e contratos de ações.
- [ ] Engine client-only, câmera ortográfica, renderer, resize, loop único, dispose e fallback clássico.
- [ ] Base, piso, paredes e abertura da janela.
Gate: cena inicia, redimensiona e desmonta sem vazamento observável.

## F2 — Blockout
- [ ] Construir todos os P1 com placeholders; hierarquia e pivôs fiéis ao JSON.
- [ ] Proxies de seleção, órbita limitada, hotspots, navegação rápida e presets de câmera.
- [ ] Capturar vistas desktop/mobile e validar composição com usuário.
Gate: proporções, janela, visibilidade e navegação aprovadas antes de GLB finais.

## F3 — Conteúdo
- [ ] Dados profissionais compartilhados, modo clássico, painéis acessíveis, currículo e contato.
- [ ] Terminal simulado, rack e arquitetura com fluxo de dados.
Gate: RF-04/05/15/16/20 acessíveis sem depender de segredos.

## F4 — Arte
- [ ] Factories procedurais, materiais, telas, modelos Blender e inventário de licenças.
- [ ] Substituir placeholders mantendo IDs; inspecionar GLB e pivôs.
Gate: composição comparada à referência aprovada.

## F5 — Ambiente
- [ ] Ciclo dia/noite, clima simulado, partículas, LEDs, interruptor, luminária e RGB.
- [ ] Áudio após gesto, modo foco, preferências locais.
Gate: RF-08–13 independentes e reversíveis.

## F6 — Personalização
- [ ] Intro pulável, tema sazonal, easter eggs e referências pessoais.
- [ ] Snapshot GitHub público com fallback e sem token no cliente.
Gate: RF-07/14/17–19 testados.

## F7 — Entrega
- [ ] Mobile, teclado, reduced motion, WebGL fallback, SEO, licenças e performance real.
- [ ] Lint, typecheck, testes unitários/E2E, build e deploy.
Gate: todos os RF-01–20 verificados; conteúdo real revisado e aprovado.

## Pendências externas
Usuário GitHub, conteúdo profissional final, currículo, links, imagens autorizadas e áudio licenciado. Não bloqueiam F1/F2. Não inventar dados.
