# INTERACTIONS — Escritório virtual 3D

Versão 1.0 · 04/12/2026 · Contrato de implementação

## 1. Referências e princípios

O escopo RF-01–RF-20 continua obrigatório. `office-layout.json` é a fonte de IDs e transforms; `ASSETS.md` define materiais e métodos de produção. A concept art low-poly premium orienta a composição, não é uma planta técnica em escala. Interações profissionais nunca dependem de descobrir segredos. Terminal é opcional para o visitante, obrigatório como recurso.

## 2. Mapa definitivo de objetos

| Asset ID | Action ID | Resposta | Foco da câmera |
|---|---|---|---|
| `switch` | `lighting.toggleMain` | Alterna luz principal e anima tecla | Nenhum |
| `main-monitor` | `content.projects` | Galeria e estudos de caso | Setup principal |
| `small-monitor` | `content.terminal` | Terminal simulado | Monitor pequeno |
| `laptop` | `content.experience` | Trajetória profissional | Notebook |
| `wall-display` | `content.github` | Dados públicos e seletor de visualização | Tela suspensa |
| `speaker-left`, `speaker-right` | `audio.controls` | Reprodução, pausa, volume e faixas | Nenhum |
| `lamp` | `lighting.toggleDesk` | Alterna luz da mesa | Nenhum |
| `phone` | `content.contact` | Contato e redes | Mesa |
| `resume-folder` | `content.resume` | Visualizar e baixar currículo | Mesa |
| `rack` | `content.architecture` | Stack, diagramas e fluxo de dados | Rack |
| `pc` | `lighting.rgbControls` | Seletor de cor e presets | Gabinete |
| `window` | `environment.controls` | Horário e clima simulados | Janela |
| `herb-planter` | `plants.water` | Regador despeja água nas 3 ervas; elas murcham com o tempo e voltam | Nenhum |
| `diploma` | `content.education` | Formação e conhecimentos | Estante |
| `botafogo-frame` | `egg.botafogo` | Preset alvinegro reversível | Nenhum |
| `photo-frame` | `content.about` | Apresentação e hobbies | Estante |
| `dumbbell-1` | `egg.gym` | Animação breve | Nenhum |
| `junimo` | `egg.junimo` | Animação surpresa | Nenhum |

21 assets com interação, 19 ações distintas. Os demais 42 são decorativos ou sistemas. `egg.gym` está associado ao `dumbbell-1`; `dumbbell-2` permanece decorativo. Não tornar todas as peças interativas.

## 3. Entrada, seleção e câmera

- Entrada: HTML e menu rápido disponíveis imediatamente; mostrar progresso real de carregamento. Montagem em ondas: base/paredes, móveis, eletrônicos, objetos pessoais, iluminação. Pular, inclusive durante a animação; movimento reduzido pula automaticamente. Reproduzir uma vez por sessão, com opção de repetir.
- Exploração: arrastar para orbitar dentro de limites, scroll/pinça para zoom; impedir vista abaixo da base e atrás das paredes. Sem personagem ou física. Preset inicial do JSON; testar enquadramento em várias telas.
- Seleção: raycast apenas contra proxies interativos; resolver mesh filho para ID de asset. Não disparar clique após gesto de arrastar. Hover discreto e cursor; toque tem feedback imediato; lista HTML equivalente para teclado.
- Conteúdo: transição de 0,6–1,0 s como valor inicial ajustável; painel HTML legível abre associado ao objeto. Transições interrompíveis: nova navegação cancela tween anterior e parte da posição atual. Retorno geral pelo botão Voltar/Esc. Foco do teclado vai ao título ou primeiro controle e retorna à origem ao fechar.
- Painéis e gestos não propagam eventos ao canvas. Nenhum modal pode aprisionar usuário ou esconder saída. Links externos explícitos; nenhum envio automático de mensagens.

## 4. Navegação rápida e modos

Atalhos: Sobre, Projetos, Experiência, Stack, Formação, GitHub, Currículo, Contato, Terminal, Configurações, Modo foco, Modo clássico e Visão geral. Atalhos profissionais disparam as mesmas ações dos objetos. URL compartilhável para seções profissionais; voltar do navegador restaura seção anterior. Modo clássico usa as mesmas informações em HTML sem carregar motor 3D. Falha no WebGL ou carregamento oferece modo clássico imediatamente.

Estados de navegação: `loading → intro → overview ↔ transitioning ↔ focused`; `classic` é alternativa independente. Modo foco é estado ortogonal, não uma rota obrigatória. Ações ambientais não abrem transição de câmera salvo janela e gabinete. Ao ativar foco, fechar painel e retornar à visão geral; esconder HUD dispensável, manter relógio opcional, áudio e saída visível. Esc sai primeiro do painel aberto, depois do modo foco, depois retorna à visão geral.

## 5. Contratos ambientais

| Sistema | Estado e comportamento |
|---|---|
| Luz principal | Booleano independente; interruptor altera apenas luz interna principal, com breve animação física |
| Luminária | Booleano independente; emissivo e luz local coerentes |
| RGB | Cor hex validada; presets roxo, branco, alvinegro e relax; alterar emissivos e luzes vinculadas, sem mudar luz natural |
| Horário | Automático local por padrão; simulação por hora/preset; interpolar amanhecer, dia, entardecer e noite; botão retornar ao horário real |
| Clima | Simulado: limpo, nublado e chuva; sem API; partículas na janela, nuvens e áudio de chuva opcional |
| Áudio | Desligado inicialmente; iniciar somente por gesto; volume 0–100%, pausa e mudo; faixas/efeitos licenciados; interromper quando página oculta e retomar apenas quando permitido |
| Animações | Vapor, folhas, ventiladores, LEDs e screensavers com intensidade adaptativa; sem movimento excessivo |
| Temas | Tema sazonal por data local, opção desligar; primeiro tema Natal, demais por configuração; não bloquear hotspots |

Preferências locais: RGB, luz principal, luminária, volume, tema e qualidade. Áudio nunca inicia automaticamente em nova visita. Horário simulado, clima, painel atual e estados temporários de easter eggs são de sessão. Não exigir conta. Relógio mostra hora simulada com indicação quando aplicável.

## 6. Conteúdo e interfaces

- Projetos: cards → detalhes com problema, solução, papel, stack, arquitetura, imagens, resultados e links públicos; marcar dados fictícios e ocultar informações confidenciais.
- Rack: seleção de projeto/tecnologia; diagrama com componentes e animação demonstrativa de requisição/resposta (não tráfego real); pelo menos um fluxo completo, alternativa textual.
- GitHub: tela suspensa apresenta dados públicos reais quando disponíveis; distinguir contribuição de atividade pública; estado carregando, vazio, erro e cache com data. Alternar relógio/visualização ambiente. Não inventar métricas.
- Formação, experiência, sobre, currículo e contato: conteúdo HTML responsivo, links verificados; currículo PDF somente quando fornecido.
- Terminal: `help`, `about`, `projects`, `experience`, `stack`, `github`, `education`, `resume`, `contact`, `clear`, `exit`; histórico por setas e autocomplete de comandos; entrada desconhecida retorna ajuda. `matrix` e `404` acionam efeitos locais reversíveis. Sem shell, eval, rede arbitrária ou acesso ao filesystem. Texto renderizado como texto, nunca HTML não sanitizado.

## 7. Easter eggs

| Ação | Resultado | Encerramento |
|---|---|---|
| `egg.botafogo` | RGB preto/branco (luz branca visível, preto representado por desligamento de emissores) | Novo clique ou alteração manual |
| `egg.junimo` | Pequena criatura percorre caminho curto na estante | Termina automaticamente |
| `plants.water` | O regador (`watering-can`) entra, passa sobre cada erva e despeja gotas; a terra escurece, a erva dá um pulo e volta ao verde. A sede só conta com a aba aberta (murcha a partir de 90 s, total em 10 min) e é guardada em `office.garden.v1`. Sem simulação botânica real | Termina sozinho em cerca de 4 s; novo clique é ignorado por 20 s ou durante a rega. Reduced motion: sem regador, só o estado volta |
| `egg.gym` | Halter faz breve animação e mostra mensagem discreta | Termina automaticamente |
| `egg.mug` | Caneca da mesa de centro: 1º clique desliza até a ponta direita, 2º balança, 3º cai no tapete e derrama café | Fica caída até recarregar (estado só de sessão) |
| `matrix`, `404` | Efeito de monitor ou interface secreta | Esc/clear/tempo limite |

### Assentos
`seat.sofa` e `seat.chair` (clique no sofá ou na cadeira ergonômica) não são easter eggs: a câmera voa do enquadramento isométrico até a altura dos olhos no assento (perspectiva, 70°). A cadeira gira para ficar de frente para a mesa. O mouse (arrastar) olha ±30° na horizontal e ±15° na vertical. Esc ou "Voltar" fazem o voo de volta; clicar em outro objeto estando sentado voa direto até ele. Com movimento reduzido não há voo nem giro. No modo clássico não há efeito.

Não criar ranking, recompensas persistentes ou minigames completos. Respeitar licenças de referências visuais; usar homenagem original ou asset autorizado. Efeitos não interferem em conteúdo profissional.

## 8. Aceite e testes

- Cada ID interativo resolve exatamente uma ação; ações compartilhadas são intencionais. Menu e teclado alcançam todas as seções profissionais.
- Clique, toque, arraste, pinça, Esc e voltar funcionam sem seleção acidental; clique rápido repetido não trava câmera.
- Interruptor não altera RGB, luminária nem hora; personalização manual prevalece sobre efeitos temporários; retornar ao automático restaura relógio real.
- Modo foco entra e sai; áudio exige gesto; recarregar mantém preferências permitidas, mas não inicia música.
- Terminal rejeita comandos desconhecidos sem execução; GitHub indisponível não impede uso; modo clássico funciona sem WebGL.
- Validar contraste, foco, teclado, movimento reduzido, tela estreita e orientação horizontal. Testar todos os RF correspondentes antes da publicação.
