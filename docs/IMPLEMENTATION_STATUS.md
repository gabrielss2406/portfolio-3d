# Estado da implementação — 0.1.0

Este documento prevalece sobre expectativas futuras nos documentos de planejamento. O escopo original e as imagens aprovadas foram preservados integralmente.

## Entregue no código
- Next.js App Router, TypeScript e motor Three.js puro, carregado no cliente.
- 64 entradas de layout, hierarquia de objetos e materiais; modelos procedurais iniciais sem GLB externo.
- Câmera ortográfica, OrbitControls, picking por raycast, navegação por botões, foco de câmera GSAP, animação de montagem.
- Luz principal, luminária, RGB, horário local, alternância dia/noite, chuva simulada e árvore natalina.
- Painéis profissionais, modo clássico, fallback WebGL, terminal simulado, modo foco e ruído ambiente sintetizado (sem música licenciada).
- Easter eggs de Botafogo, horário, Junimo, academia, rega e caneca derrubável; comandos secretos no terminal.
- Endpoint GitHub para repositórios públicos, condicionado à configuração de usuário.
- CSS responsivo e controle de redução de movimento em transições principais.

## Pendências e diferenças em relação ao escopo final
- Visual ainda é um protótipo procedural. Primeira passada de refino contra a concept art feita (ver "Refino visual"); restam proporções, sombras, oclusão, hitboxes e elementos pequenos. Os 23 modelos inicialmente previstos para Blender foram substituídos por aproximações procedurais; não foram gerados GLBs.
- Integração GitHub mostra repositórios; calendário real de contribuições, snapshots persistidos e atualização na tela 3D ainda não implementados.
- Conteúdo profissional inicial é parcial; preencher links, currículo, datas, projetos e imagens em src/content/profile.ts. Não há dados privados de clientes.
- Servidor mostra stack e fluxo conceitual, não simulação detalhada por projeto.
- Efeitos avançados (vapor, nuvens, folhas, relógio real, ventiladores, LEDs animados), áudio lo-fi musical, temas sazonais adicionais, persistência de preferências/conquistas, terminal com autocompletar/histórico navegável, Konami e minigames não estão completos.
- GSAP controla animações; estado atualmente em React local, ainda não migrado para Zustand Vanilla conforme arquitetura original. CSS convencional em vez de Tailwind. Dependências de teste E2E/unitário previstas ainda não adicionadas.
- Revisar acessibilidade, foco de teclado em painéis, desempenho mobile, descarte de recursos e tratamento de perda do contexto WebGL. Não há testes visuais ou E2E executados.

## Validações realizadas
- scripts/validate-layout.mjs: 64 elementos, 24 interativos; IDs, referências, materiais, dimensões e ciclos de hierarquia válidos.
- npm install, npm run check (tsc --noEmit + validate-layout) e npm run build: passam (Next 15.5.12).
- Cena renderiza em Chrome headless (SwiftShader) via npm run dev; comparada visualmente com concept-approved.png. Sem testes unitários, E2E ou visuais automatizados.

## Refino visual (comparação com concept-approved.png)
Feito:
- Paleta mais escura/roxa: novo material `wall` (#2b2236) nas paredes, piso mais escuro e alaranjado, folhagem mais verde-limão, tecido mais escuro.
- Luz: exposição e ambiente/sol reduzidos, luz roxa mais forte, brilho laranja quente na estante, céu da janela em tom de pôr do sol (antes azul-acinzentado).
- Cadeira em preto (antes cinza arroxeado).
- Rack movido para x=1.85 e gabinete RGB para x=1.28, como no concept (PC entre mesa e rack).

## Estrutura do código (refatoração modular)
Segue a árvore de `ARCHITECTURE.md` §4; comportamento e visual preservados.
- `experience/`: `core/OfficeEngine` (fachada: `apply`, `focus`, `focusScreen`, `home`, `sit`, `pushMug`, `highlight`, `setHotspotLayer`, `object`, `dispose`), `assets/` (materiais, primitivos, `factories/` por zona com registro id→builder), `world/buildOffice`, `systems/` (lighting, weather, seasonal, mugPush), `camera/CameraController`, `input/` (picking, highlight, hotspots). Não importa React.
- `state/`: hooks (`useEngine`, `useOfficeSettings`, `useAmbientAudio`, `useToast`) e `dispatchAction`, o dispatcher único de 3D, hotspots, navegação, terminal e modo clássico.
- `features/`: projects, architecture, github, contact, terminal (`commands.ts` puro), settings.
- `components/`: `Office` (composição), `Hud`, `Hotspots`, `Panel`, `PanelContent`, `Classic`.
- `domain/`: tipos e definições de navegação/hotspots. `content/profile.ts` tipado. CSS dividido em `app/styles/*`.
- Dívidas: estado ainda em hooks React (Zustand segue pendente); lista de actions duplicada em `scripts/validate-layout.mjs` (Node não importa o TS); sem testes unitários dos módulos puros (`commands.ts`, `dispatchAction`).

## Refino de UI (hotspots, painel, modo clássico)
- Hotspots: marcadores HTML pulsantes projetados do 3D a cada frame (`input/hotspots.ts`, componente `Hotspots`). Seções profissionais têm rótulo fixo; luz/RGB/ambiente/som só no hover. Objetos de easter egg não têm marcador. Hover num objeto ou marcador aplica brilho roxo (`input/highlight.ts`). Pulso desligado com reduced motion.
- Apresentação por objeto (`domain/presentation.ts`, `components/Dialog.tsx`): monitor principal abre tela de desktop, notebook abre tela de laptop, monitor pequeno abre terminal, tela suspensa abre painel do GitHub, todos centralizados sobre a cena. O rack tem 4 hotspots (Front-end, Back-end, Dados, Infra) ancorados nas unidades, cada um abre a tela do servidor com as tecnologias daquela área (abas alternam entre servidores; `profile.stack` agora é agrupado por área). Luz, Som e Ambiente abrem o painel de ambiente (ver abaixo). Sobre, Formação, Contato e Currículo seguem na gaveta lateral. Interruptor e luminária continuam alternando direto, agora com aviso.
- Sistema do monitor principal (`features/os/`): em telas ≥ 900px é um Linux estilo GNOME montado na tela 3D (painel superior com data/hora reais, dock com Arquivos e Terminal, uma janela por vez; Arquivos mostra `~/projetos` com uma pasta por projeto e um README com descrição e link; o Terminal reusa o do monitor pequeno). Em telas menores é um celular (tela inicial com Projetos, Sobre e Contato; Projetos → lista → detalhe, voltar e pílula de início). Os projetos só têm nome, descrição e link em `profile.ts`; sem link mostra "Link ainda não disponível". Limites: janelas simuladas (sem arrastar/redimensionar, botões minimizar/maximizar decorativos); texto do Linux fica menor por causa do mapeamento 1280px → plano 3D.
- Dev e build isolados (`next.config.mjs`): `next dev` usa `.next`; `next build`/`next start` usam `.next-build`; `NEXT_DIST_DIR` troca a pasta (ex.: um segundo servidor de dev em outra porta). Antes os dois dividiam `.next` e um build ou limpeza com o dev rodando apagava `routes-manifest.json`/`pages-manifest.json`, quebrando todas as requisições até reiniciar.
- Navegação entre servidores (`features/architecture/ServerArrows.tsx`): com a câmera numa unidade do rack, duas setas verticais no estilo do display do servidor (verde, scanlines, vinheta) ficam acima e abaixo da tela, com o nome do servidor de destino; as teclas ← ↑ e → ↓ fazem o mesmo. A navegação é circular: acima do Front-end a seta vira "ir ao fim" (Infra) e abaixo do Infra vira "voltar ao topo" (Front-end). A posição vertical das setas depende da largura da janela (proporção da tela do servidor); conferir em janelas muito estreitas ou largas.
- Painel de ambiente (`components/AmbientPanel.tsx`, `features/settings/*`, `state/useOfficeSettings.ts`, `state/useAmbientAudio.ts`, `domain/ambient.ts`): um painel fixo e compacto no canto inferior direito (botão "Ambiente", ao lado de "Visão geral"), que não escurece a cena, substitui os botões e os 3 popovers antigos. Seções: Cenas (Dia, Noite, Foco, Cinema), Luz (principal, luminária e RGB: liga/desliga, brilho; temperatura da luz principal; cor RGB), Janela/horário/clima (janela, hora do dia por slider ou seguindo o relógio, chuva, decoração natalina) e Som (ambiente e chuva com volumes separados; chuva só com a chuva ligada e abafada com a janela fechada; só toca depois do clique). O sol percorre um arco pela hora (entra pela janela de manhã). As escolhas ficam salvas no navegador (`office.ambient.v1`, `office.sound.v1`) com validação (`normalizeSettings`, coberta por `scripts/check-ambient.mjs`, que roda no `npm run check`); "Restaurar padrão" limpa. Objetos da sala (gabinete RGB, caixa de som) abrem o painel já na seção certa; interruptor, luminária e janela continuam alternando direto. Esc fecha o painel antes de sair do zoom. Limites: o áudio é sintetizado e não foi ouvido em teste (headless não libera o AudioContext sem gesto real); a posição do sol e as sombras mudam com a hora, então o visual padrão (hora local) pode diferir do anterior; a seção Clima ficou junto de Horário em vez de separada.
- Janela abre/fecha: clicar na janela (ou no marcador "Janela") baixa uma persiana (malha `shade` do builder `windowFrame`, animada por `OfficeEngine.setWindow`) e a luz de fora some (`Lighting.setWindowOpen`: sol e luz ambiente caem a 0 em 0,8 s); clicar de novo abre. O mesmo controle existe como "Janela aberta" no painel de ambiente. A interação da janela em `office-layout.json` agora é `window.toggle`. Não foi alterado: o brilho do céu de fora é só a persiana cobrindo o vidro; a luz da lâmpada/RGB continua.
- Zoom de frente na estante (`SHELF_ZOOM` em `domain/presentation.ts`): Formação dá zoom reto no diploma (plano `screen` do builder `frame`, `fill` 0,3); Sobre mostra a estante inteira de frente (plano invisível `screen-shelf` no builder `shelf`, `fill` 0,74), porque tem várias referências. Os dois abrem a gaveta ao lado e mostram o botão "Voltar". O picking ignora planos invisíveis, para eles não bloquearem os objetos atrás. Contato segue com o zoom isométrico antigo; Currículo dá zoom reto por cima na pasta (plano invisível `screen-top` do builder `resumeFolder`, `fill` 0,3). Itens de easter egg da estante (relógio, Junimo, etc.) não mudaram. Em telas < 900px esses dois quadros não dão mais zoom (só a gaveta).
- Botão de voltar (`BackButton` em `components/Hud.tsx`, `.zoom-nav` em `dialogs.css`): pílula logo abaixo do título, com seta roxa, rótulo ("Voltar ao escritório" / "Voltar ao rack") e a dica da tecla Esc; no rack mostra também "Escolha um servidor no rack". Só aparece com a câmera dentro de um objeto.
- Tela do monitor principal maior: a câmera enquadra a tela ocupando ~94% da largura (`MAIN_MONITOR_FILL` em `domain/presentation.ts`; as outras telas seguem em 72%). Ícones de projeto opcionais: `icon` em cada projeto de `profile.ts` (ex.: `/images/projects/trembao.png`, arquivo em `public/images/projects/`). Com ícone ele aparece na pasta do Linux, no README, na lista e no detalhe do celular e na lista do modo clássico; sem ícone (ou se a imagem falhar) o Linux mostra a pasta genérica e os demais não mostram nada. Nenhum ícone foi inventado: todos os projetos estão sem `icon`.
- Fluxo do rack (viewport ≥ 900px): um único hotspot "Stack" na sala. Clicar dá zoom no rack inteiro (plano `screen-rack`), onde aparecem os 4 hotspots dos servidores; escolher um desliza a unidade para fora (`ScreenStage`, grupos `unit-<i>`) e a câmera vai para o display frontal dela. Esc/"Voltar" sobe um nível (servidor → rack → sala). Em telas estreitas, "Stack" abre o cartão com abas.
- Realismo das telas: o conteúdo é desenhado como o sistema do próprio objeto (desktop com wallpaper e dock no monitor, editor no notebook, terminal fosforescente, quadro no GitHub, display LCD verde na unidade do servidor), sem barra de janela nem botão de fechar; por cima, vidro com scanlines, vinheta e reflexo, animação de ligar a tela e luz que a tela projeta no entorno. Ainda é HTML mapeado por `matrix3d`, não textura 3D: não recebe sombras nem luz da cena.
- Telas dentro dos objetos (viewport ≥ 900px): monitor principal, notebook, monitor pequeno, tela suspensa e as 4 unidades do rack. A câmera dá zoom de frente na tela do objeto (`CameraController.focusScreen`, limites de órbita suspensos) e o conteúdo HTML é fixado sobre o plano 3D da tela (`OfficeEngine.focusScreen/bindScreenLayer`, homografia em `core/homography.ts` → `matrix3d` a cada frame). Os planos são meshes chamados `screen` (monitores/notebook) e `screen-<front|back|data|infra>` (invisíveis, no rack). Esc, × ou "Visão geral" voltam à câmera inicial. Em telas menores que 900px, ou se o plano não existir, usa-se o diálogo centralizado de antes. Limites: o conteúdo tem resolução lógica fixa de 1000px de largura e a altura segue a proporção do plano; câmera é ortográfica, então não há perspectiva real dentro da tela; verificado só por screenshots em Chrome headless.
- Painel (gaveta): lateral (bottom sheet no mobile) com título grande, foco movido ao abrir e devolvido ao fechar; conteúdo compartilhado em `features/*`.
- Modo clássico: `components/Classic.tsx`, página editorial com barra âncora e seções; mesmo `profile.ts`, sem motor 3D.
- Tipografia: Bricolage Grotesque, Instrument Sans e JetBrains Mono via next/font/google (requer rede no build).
- Limites: marcadores usam o centro da caixa do objeto (podem ficar ligeiramente deslocados em objetos altos), sem oclusão; verificado só por screenshots em Chrome headless (1448×1000 e 390×844), sem E2E.

Divergências restantes:
- Hera pendurada na estante e no topo do rack, vapor da caneca, vitrais/troféus: não modelados.
- Chão do concept tem LED também sob a mesa e brilho de bordas nas paredes; aqui só a base e o LED traseiro.
- Cadeira sem encosto de tela, sofá menor e sem textura de manta, vasos sem faces facetadas, janela com skyline simplificado sem montanhas.
- Tela suspensa mostra texto de atividade, não a paisagem de montanhas do concept.
- Luz do sol no código (4,6,2) difere do JSON (5,5,0); câmera alvo e luzes ainda fixas em `systems/lighting.ts` e `camera/CameraController.ts`.
- Mudanças de aparência aprovadas pelo usuário apenas em escopo geral; revisar visualmente no navegador.

## Assentos, caneca e currículo na mesa de centro
- Assentos (`seat.sofa`, `seat.chair`; `OfficeEngine.sit`, `CameraController.sit/fly/flyOut`): clicar no sofá ou na cadeira leva a câmera, por voo GSAP de 1,8 s, da vista isométrica até os olhos no assento. Na entrada a câmera de perspectiva (`PerspectiveCamera`, 70°) começa com a mesma posição e o mesmo enquadramento da ortográfica (`orthoFov`), então não há salto. Sentado, arrastar o mouse olha ±30° (yaw) e ±15° (pitch); a mira central é o setup (sofá) ou o monitor principal (cadeira). A cadeira (rotação 180° no layout) gira para ficar de frente para a mesa e desgira ao sair. Esc/"Voltar" voltam voando; clicar em um objeto sentado voa direto até a vista dele (`flyOut`), sem passar pela vista geral. `CameraController.active` é a câmera usada por render, picking, hotspots e `ScreenStage.pin`. Limites: trajetória em linha reta com ease (passa por cima do encosto, calculado e não conferido por colisão); altura do olho, mira e FOV são estimados; sem animação de sentar/levantar do corpo (não há avatar). Em telas estreitas e no modo clássico o comportamento de painéis não mudou.
- Caneca derrubável (`egg.mug`, ativo `coffee-mug`, `systems/mugPush.ts`): ativo novo na mesa de centro (a caneca `mug` da mesa do PC não mudou). 1º clique desliza até x=0,40 (borda em 0,45), 2º balança e chega a 0,43, 3º cai no tapete (x=0,62), quica, deita e abre uma poça (material `coffee`). Depois de caída, novos cliques só repetem o aviso; recarregar reseta. Reduced motion pula direto ao fim. Limites: poça e pose deitada estimadas; a poça é um disco achatado, sem física; a caneca não colide com nada além dos caminhos livres escolhidos no layout.
- Currículo (`resume-folder`) agora está na mesa de centro (`coffee-table`, x=-0,30, z=-0,08); os livros foram para x=-0,02 para abrir espaço, deixando livre o caminho z=0,18 da caneca. Mesma ação `content.resume` e mesmo hotspot.
- `scripts/validate-layout.mjs`: `egg.mug`, `seat.sofa` e `seat.chair` entraram na lista de ações.

## Como continuar
1. Instalar dependências e executar check/build/dev.
2. Abrir a cena e comparar com docs/references/concept-approved.png.
3. Ajustar src/config/office-layout.json e src/experience/models.ts.
4. Validar interações com docs/INTERACTIONS.md.
5. Completar conteúdo e recursos pendentes conforme docs/ROADMAP.md.
