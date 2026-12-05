# ARCHITECTURE — Portfólio interativo 3D

Versão 1.0 · 04/12/2026 · Decisões para implementação

## 1. Objetivo e limites

Construir o escritório low-poly premium aprovado, com conteúdo profissional indexável e modo clássico independente. Three.js puro, sem React Three Fiber. O motor não depende de React. Sem banco, autenticação, CMS, shell, multiplayer, física de jogo ou servidor dedicado obrigatório. Consultar escopo RF-01–RF-20, `ASSETS.md`, `office-layout.json` e `INTERACTIONS.md`.

## 2. Stack e decisões

| Tecnologia | Uso |
|---|---|
| Next.js (App Router) + React | HTML, rotas, SEO, painéis, entrega estática quando possível |
| TypeScript em modo strict | Contratos de conteúdo, assets, ações e estados |
| Three.js + addons | WebGLRenderer, cena, câmera ortográfica, OrbitControls, Raycaster, GLTFLoader |
| GSAP | Transições de câmera e montagem, com cancelamento explícito |
| Zustand vanilla + binding React | Estado compartilhado sem acoplar engine a componentes |
| Tailwind CSS | HUD, painéis e modo clássico |
| Blender Python + GLB | Geração offline de modelos complexos; não dependência no runtime |
| Web Audio API / HTMLAudioElement | Áudio ambiente e mixagem simples |
| Vitest + Playwright | Testes unitários e fluxos de navegador |
| Vercel | Hospedagem proposta; alternativa estática possível |

Versões exatas serão fixadas no lockfile na inicialização após verificar compatibilidade. npm como gerenciador inicial. Sem biblioteca de física ou pós-processamento obrigatório. Nada de serviço pago necessário para o MVP; limites de hospedagem e API devem ser conferidos antes da publicação.

## 3. Fluxo de dependências

```mermaid
flowchart TD
  UI[HTML / React / modo clássico] --> Actions[Action dispatcher]
  Input[Pointer / raycaster / teclado] --> Actions
  Actions --> Store[Estado compartilhado vanilla]
  Store --> UI
  Store --> Engine[Engine Three.js]
  Layout[office-layout.json] --> Registry[Asset registry / factories]
  Registry --> Engine
  Models[GLB e texturas] --> Registry
  Content[Conteúdo tipado] --> UI
  Content --> Screens[Telas 3D]
  GH[Adaptador GitHub / snapshot] --> Content
  Engine --> Screens
```

Engine não importa React, componentes ou serviços de API. UI não manipula meshes diretamente. Objetos visuais não são fonte de verdade de estado funcional. Dispatcher valida ações e executa transições de estado; sistemas observam mudanças relevantes. Renderização por frame fica fora do store (sem updates React a cada tick).

## 4. Organização do repositório

```text
portfolio/
  docs/{SCOPE,ASSETS,INTERACTIONS,ARCHITECTURE,ART_DIRECTION}.md
  docs/references/                 # concept art e planta aprovadas
  scripts/blender/                 # geração determinística offline
  scripts/validate-layout.ts
  scripts/update-github.ts
  public/models/
  public/textures/
  public/audio/
  public/images/
  public/resume/
  src/app/                         # /, /classic, seções e metadados
  src/components/                  # UI, HUD, painéis e fallback
  src/config/office-layout.json    # única fonte editável do layout
  src/config/themes.ts
  src/content/                     # perfil, projetos, experiência, formação
  src/domain/                      # tipos, actions, validação
  src/state/                       # stores vanilla e persistência
  src/experience/
    core/                          # Engine, render loop, lifecycle, quality
    assets/                        # registry, loader, factories, materials
    world/                         # Office, objetos, hierarquia
    camera/                        # controles, presets, transitions
    input/                         # picking, gesto, seleção
    systems/                       # lighting, time, weather, particles, screens
    animation/                     # intro, idle, easter eggs
    audio/                         # mixer, playback, lifecycle
  src/features/{projects,terminal,github,focus,architecture}/
  tests/{unit,e2e}/
  AGENTS.md
  README.md
```

Arquivos existentes devem ser movidos para os destinos indicados, não duplicados como fontes editáveis. Concept art aprovada: terceira imagem low-poly; alternativas de distribuição não aplicadas. `ART_DIRECTION.md` consolida as referências e decisões vigentes.

## 5. Contrato de assets

- Schema atual 1.0.1, metros, Y para cima, +X direita, +Z frente, pivô inferior central; W/H/D local; filhos em coordenadas locais; graus Y convertidos para radianos. Grupo pai não recebe escala das dimensões. Usar bounds para normalizar GLB quando necessário, preservando orientação/pivô.
- Sala 5,40 × 4,20 m, altura 2,80 m, base 0,18 m. Paredes fundo/direita; janela exige abertura real na parede direita. Câmera inicial e defaults do JSON. Interruptor na extremidade esquerda da parede de fundo.
- Validar IDs únicos, parent existente, ausência de ciclos, materiais definidos, números finitos, dimensões positivas, estratégias suportadas e actions conhecidas. Construir pais antes de filhos. Nenhum path planejado é tratado como modelo disponível até existir arquivo.
- AssetRegistry mantém Map ID → Group, proxy de seleção, metadados e recursos compartilhados. Factory procedural por tipo; GLB por caminho com cache e clones quando necessário. Luz e sistema têm builders próprios. Falhas individuais mostram placeholder proporcional e registro diagnóstico; assets essenciais preservam navegação.
- Compartilhar materiais/geometrias quando possível; instancing em ripas, livros e folhas repetidas. Materiais RGB mutáveis têm instâncias independentes quando necessário. Texturas de tela em CanvasTexture com atualização sob demanda; texto profissional em HTML, não apenas textura.
- Exportação Blender em glTF 2.0/GLB, escala metros, transform aplicado, origem consistente e sem câmeras/luzes desnecessárias. Inventário de licenças; scripts determinísticos com seed fixa. Evitar dependência de assets externos pagos.

## 6. Engine e ciclo de vida

1. HTML e conteúdo disponíveis antes do carregamento do 3D. Importar módulo 3D somente no cliente e sob demanda; fallback se WebGL falhar.
2. Inicializar renderer, cena, câmera, controls, resize observer, store subscriptions e gerenciador de recursos.
3. Carregar layout validado e recursos essenciais, construir hierarquia, luz e proxies; carregar detalhes secundários progressivamente.
4. Rodar um único loop requestAnimationFrame: delta limitado, updates de sistemas/controles, render. Pausar quando aba oculta; reiniciar delta ao voltar. Reduzir atividade quando não houver animação visível.
5. Na desmontagem ou troca para clássico: cancelar RAF/tweens, remover listeners/subscriptions, desconectar observers, parar áudio, liberar recursos GPU com deduplicação e descartar renderer/controls. Tratar perda/restauração de contexto com fallback e possibilidade de reiniciar.

CameraController usa câmera ortográfica, limites de azimute/elevação/zoom calculados no blockout, presets ancorados em bounds de objetos e ajuste por aspect ratio. Suspender orbit durante tween, restaurar ao terminar/cancelar. Presets têm valores iniciais testáveis, não coordenadas finais inventadas. Raycaster usa proxies e camada interativa; ponteiro normalizado pela área do canvas; excluir UI.

## 7. Estado e ações

| Slice | Campos essenciais |
|---|---|
| navigation | mode, phase, activeSection, selectedAssetId, transitionId, introSkipped, focusMode |
| lighting | mainLightOn, deskLightOn, rgbColor, rgbPreset |
| environment | timeMode, simulatedHour, weather, seasonalEnabled |
| audio | enabled, muted, volume, track, playbackStatus |
| quality | tier, reducedMotion, contextStatus |
| content | githubStatus, githubSnapshot |
| eggs | activeEffects, cooldowns (sessão) |

Action IDs conforme INTERACTIONS. Eventos de UI e cena passam pelo mesmo dispatcher; payloads tipados e validados (hex, volume, hora, enum). Estado derivado: hora efetiva, iluminação natural, visibilidade de HUD. Efeitos temporários têm overlay separado e não sobrescrevem preferências persistidas. Persistir somente whitelist versionada em localStorage, tratar indisponibilidade e valores inválidos. Não persistir credenciais nem sessão de áudio ativa. Nenhuma operação arbitrária via terminal.

## 8. Conteúdo, SEO e GitHub

Conteúdo local tipado, compartilhado pelos dois modos. Projetos com slug, descrição, problema, papel, tecnologias, arquitetura, resultados comprováveis, mídia e links; campos opcionais não aparecem vazios. Rotas clássicas indexáveis, títulos e descrições, sitemap, Open Graph, links semânticos; URLs de seção no 3D via query/hash validado. Não renderizar conteúdo principal só em canvas. Currículo e informações pessoais revisados antes de publicar.

GitHub: preferir snapshot público gerado no build ou por rotina de CI, cache local no deploy com timestamp; leitura do perfil e repositórios públicos via API oficial. Dados de contribuição apenas se fonte legítima disponível (GraphQL com credencial no ambiente de CI/servidor quando necessário); não equiparar eventos públicos a total de contribuições. Sem token no bundle ou variáveis NEXT_PUBLIC. Falha de atualização conserva último snapshot válido e informa data; sem snapshot mostra link público e estado indisponível. Nome de usuário será configurado quando fornecido. Não depender de rede na inicialização da cena. Para atualização em tempo real futura, endpoint server-side cacheado e rate-limit, fora da necessidade inicial.

## 9. Qualidade, mobile e acessibilidade

Metas iniciais de engenharia (não benchmarks medidos nem garantias): desktop 60 FPS, mobile 30 FPS em dispositivos representativos; pacote 3D essencial transferido até 3 MB comprimidos; total inicial de cena até 8 MB comprimidos, excluindo áudio sob demanda. Revisar budgets após blockout e perfil real. Monitorar frame time p95, draw calls, triângulos, memória e transferências. Priorizar LCP do HTML e interação sem aguardar o 3D.

Qualidade alta/média/baixa: limitar DPR (1–1,75 inicialmente), reduzir sombras dinâmicas, partículas e frequência de atualização de telas; evitar múltiplas luzes com sombra, usar iluminação baked quando compatível com ciclo natural. Sem reflexos caros obrigatórios. Downgrade após janela de frame time ruim, com histerese para evitar oscilação. Mobile mantém conteúdo e hotspots via menu; órbita e zoom limitados, painéis em tela cheia quando necessário. Modo clássico sempre disponível, inclusive sem WebGL. Respeitar prefers-reduced-motion; foco visível, teclado, labels acessíveis, contraste e feedback não apenas por cor.

## 10. Segurança, privacidade e licenças

Validar dados externos e URLs; permitir apenas protocolos esperados; React escapa texto; sem eval, shell ou HTML arbitrário no terminal. Credenciais apenas no ambiente privado de build/servidor. Sem coleta de dados pessoais obrigatória, analytics não incluído por padrão. Usar preferências locais. Registrar origem e licença de áudio, modelos, texturas, fontes e referências culturais; conteúdo profissional fictício sinalizado. Não publicar fotos ou dados de clientes sem autorização.

## 11. Estratégia de testes

- Unitários: schema e hierarquia, dispatcher, persistência/migração, cálculo do horário, presets, parser de terminal, transformação de snapshot GitHub.
- Integração: factories e registry, parent transform, proxies de clique, cancelamento de câmera, independência das luzes, áudio após gesto, dispose e reentrada.
- E2E: intro/pular, menu, cada seção profissional, modo clássico, teclado/ESC, viewport mobile/toque, movimento reduzido, falhas de GLB e GitHub, WebGL indisponível. Testes visuais de composição em dia/noite e desktop/mobile; testes de GPU também em hardware real, não só headless.
- Build: lint, typecheck, validação de layout, testes unitários, build de produção e smoke e2e. CI falha em referências inexistentes essenciais na entrega final; na fase blockout placeholders são permitidos e rastreados.

## 12. Sequência de implementação e gates

| Fase | Entrega e gate |
|---|---|
| 1 Fundação | Repo, dependências fixadas, schema, engine, câmera, base e paredes; cena abre, resize e dispose funcionam |
| 2 Blockout | Todos os móveis principais com proxies, abertura da janela, proporções, câmera e navegação; aprovar visual antes dos GLB finais |
| 3 Conteúdo | Painéis, modo clássico, dados profissionais, terminal e rack; todas as seções acessíveis sem 3D |
| 4 Arte | Modelagem procedural e scripts Blender, materiais, texturas e decoração; comparar com concept art |
| 5 Ambiente | Ciclo, clima, interruptor, RGB, som e foco; independência dos sistemas validada |
| 6 Personalização | Easter eggs, tema, GitHub, montagem animada; regressão de navegação |
| 7 Entrega | Mobile, acessibilidade, performance, licenças, SEO, testes e deploy; RF-01–20 aprovados |

## 13. Decisões assumidas e pendências de execução

Next.js, Zustand vanilla, GSAP, Tailwind, npm, Vitest, Playwright e Vercel são decisões propostas para fechar arquitetura, não dependências previamente instaladas. Snapshot GitHub via build/CI e painel HTML em vez de SO virtual são escolhas de simplicidade. Natal como tema inicial e budgets numéricos são propostas ajustáveis. O mapa acrescenta interação de academia prevista no escopo, já incorporada ao JSON. Nenhuma biblioteca foi instalada, nenhum modelo GLB gerado e nenhum benchmark executado nesta etapa. Validar coordenadas, sobreposições, câmera e licenças no protótipo. Conteúdo real, usuário GitHub, currículo e trilhas de áudio ainda precisam ser fornecidos/selecionados. Não há impedimento para iniciar o blockout.
