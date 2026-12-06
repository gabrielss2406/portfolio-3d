# ASSETS — Escritório virtual 3D

**Versão:** 1.0 · **Estado:** inventário de produção; modelos ainda não criados.

## 1. Referências e decisões

Base: escopo fechado, concept art low-poly premium aprovada e layout-base de diorama aberto. Dimensões internas: 5,40 × 4,20 m; altura 2,80 m; base 0,18 m. Paredes no fundo e à direita, como na imagem. Frente e esquerda abertas. Sofá, tapete e mesa de centro incluídos. Alternativas da imagem de mudanças não foram aplicadas automaticamente.

As coordenadas são uma proposta de blockout, não medidas extraídas da imagem. A posição do interruptor foi ajustada à extremidade esquerda da parede de fundo, pois não existe parede esquerda. Rack, gabinete e estante devem manter os pontos de interação visíveis. Validar câmera, folgas e dimensões em uma cena real antes de congelar os transforms.

## 2. Convenções

- `office-layout.json` é a fonte de verdade para IDs, materiais, transforms e associações de interações.
- Three.js puro; metros; Y para cima, X para a direita, Z para a frente. Origem no centro da base do piso; superfície em Y=0,04.
- Dimensões W×H×D são locais; pivô inferior central. Modelos orientados para +Z; rotação em graus convertida para radianos no carregador. Filhos usam coordenadas locais do pai; não aplicar escala das dimensões ao grupo pai.
- `procedural`: construir no Three.js. `blender-script`: gerar por script e exportar GLB original. `light`: luz virtual. `system`: elemento gerenciado por sistema.
- P1 = necessário para composição/funcionalidade base; P2 = detalhe ou polimento. Prioridades são de produção, não remoção de requisitos do escopo.
- Caminhos GLB são destinos planejados, não arquivos existentes. Nenhum asset externo foi baixado.

## 3. Inventário

**63 entradas:** 37 procedural, 23 blender-script, 2 light, 1 system. Inclui instâncias, luzes e um sistema; não equivale ao número de arquivos GLB únicos.

| ID | Objeto | Zona | W×H×D (m) | Método | Interação | Prioridade |
|---|---|---|---|---|---|---|
| `base` | Base do diorama | structure | 5.76 × 0.18 × 4.56 | procedural | — | P1 |
| `floor` | Piso de madeira | structure | 5.4 × 0.04 × 4.2 | procedural | — | P1 |
| `back-wall` | Parede de fundo | structure | 5.4 × 2.8 × 0.12 | procedural | — | P1 |
| `right-wall` | Parede direita | structure | 0.12 × 2.8 × 4.2 | procedural | — | P1 |
| `back-baseboard` | Rodapé fundo | structure | 5.4 × 0.08 × 0.025 | procedural | — | P1 |
| `right-baseboard` | Rodapé direito | structure | 0.025 × 0.08 × 4.2 | procedural | — | P1 |
| `shelf` | Estante alta | personal | 1.15 × 2.15 × 0.36 | procedural | — | P1 |
| `switch` | Interruptor | personal | 0.09 × 0.13 × 0.035 | procedural | `lighting.toggleMain` | P1 |
| `desk` | Mesa com gaveteiros | setup | 2.2 × 0.75 × 0.75 | procedural | — | P1 |
| `chair` | Cadeira ergonômica | setup | 0.65 × 1.15 × 0.65 | blender-script | — | P1 |
| `main-monitor` | Monitor principal | setup | 0.87 × 0.5 × 0.19 | procedural | `content.projects` | P1 |
| `small-monitor` | Monitor secundário | setup | 0.39 × 0.31 × 0.15 | procedural | `content.terminal` | P1 |
| `laptop` | Notebook | setup | 0.34 × 0.26 × 0.25 | blender-script | `content.experience` | P1 |
| `wall-display` | Tela suspensa | setup | 1.45 × 0.82 × 0.055 | procedural | `content.github` | P1 |
| `speaker-left` | Caixa de som left | setup | 0.16 × 0.28 × 0.13 | procedural | `audio.controls` | P1 |
| `speaker-right` | Caixa de som right | setup | 0.16 × 0.28 × 0.13 | procedural | `audio.controls` | P1 |
| `keyboard` | Teclado | setup | 0.43 × 0.035 × 0.15 | procedural | — | P1 |
| `mousepad` | Mousepad | setup | 0.75 × 0.005 × 0.31 | procedural | — | P1 |
| `mouse` | Mouse | setup | 0.07 × 0.045 × 0.11 | blender-script | — | P1 |
| `lamp` | Luminária articulada | setup | 0.18 × 0.55 × 0.2 | blender-script | `lighting.toggleDesk` | P1 |
| `mug` | Caneca | setup | 0.09 × 0.1 × 0.09 | procedural | — | P1 |
| `phone` | Celular | setup | 0.08 × 0.012 × 0.15 | procedural | `content.contact` | P1 |
| `resume-folder` | Pasta de documentos | setup | 0.23 × 0.035 × 0.3 | procedural | `content.resume` | P1 |
| `usb` | Pendrive | setup | 0.018 × 0.009 × 0.06 | procedural | — | P2 |
| `desk-led` | LED traseiro da mesa | setup | 2.06 × 0.02 × 0.02 | procedural | — | P1 |
| `rack` | Rack de servidores | tech | 0.6 × 2.08 × 0.6 | procedural | `content.architecture` | P1 |
| `router` | Roteador | tech | 0.32 × 0.12 × 0.23 | procedural | — | P1 |
| `pc` | Gabinete RGB | tech | 0.28 × 0.55 × 0.5 | procedural | `lighting.rgbControls` | P1 |
| `window` | Janela e moldura | nature | 1.65 × 1.35 × 0.08 | procedural | `environment.controls` | P1 |
| `blinds` | Persiana | nature | 1.65 × 0.43 × 0.1 | procedural | — | P1 |
| `herb-planter` | Jardineira | nature | 1.44 × 0.19 × 0.23 | procedural | `plants.water` | P1 |
| `watering-can` | Regador (só aparece durante a rega) | nature | 0.18 × 0.21 × 0.39 | procedural | — | P1 |
| `herb-1` | Hortelã | nature | 0.35 × 0.32 × 0.22 | blender-script | — | P1 |
| `herb-2` | Manjericão | nature | 0.35 × 0.32 × 0.22 | blender-script | — | P1 |
| `herb-3` | Cebolinha | nature | 0.35 × 0.32 × 0.22 | blender-script | — | P1 |
| `plant-window` | Planta grande junto à janela | nature | 0.52 × 1.22 × 0.52 | blender-script | — | P1 |
| `plant-front` | Planta frontal | nature | 0.48 × 0.85 × 0.48 | blender-script | — | P1 |
| `plant-shelf` | Planta pendente da estante | personal | 0.43 × 0.68 × 0.34 | blender-script | — | P1 |
| `plant-rack` | Planta do rack | tech | 0.28 × 0.38 × 0.28 | blender-script | — | P1 |
| `diploma` | Diploma Inatel | personal | 0.36 × 0.26 × 0.035 | procedural | `content.education` | P1 |
| `botafogo-frame` | Camisa do Botafogo emoldurada | personal | 0.39 × 0.32 × 0.045 | procedural | `egg.botafogo` | P1 |
| `books` | Conjunto de livros | personal | 0.44 × 0.23 × 0.18 | procedural | — | P1 |
| `clock` | Relógio retrô | personal | 0.19 × 0.22 × 0.09 | blender-script | — | P1 |
| `hourglass` | Ampulheta | personal | 0.12 × 0.23 × 0.12 | blender-script | — | P1 |
| `time-device` | Dispositivo de viagem no tempo | personal | 0.3 × 0.27 × 0.23 | blender-script | — | P1 |
| `photo-frame` | Porta-retrato | personal | 0.24 × 0.2 × 0.055 | procedural | `content.about` | P1 |
| `shelf-pot` | Vaso pequeno | personal | 0.14 × 0.24 × 0.14 | blender-script | — | P1 |
| `junimo` | Referência Junimo | personal | 0.18 × 0.19 × 0.15 | blender-script | `egg.junimo` | P1 |
| `chicken` | Galinha decorativa | personal | 0.15 × 0.18 × 0.15 | blender-script | — | P2 |
| `lower-books` | Livros inferiores | personal | 0.36 × 0.2 × 0.17 | procedural | — | P1 |
| `mat` | Colchonete enrolado | personal | 0.19 × 0.62 × 0.19 | procedural | — | P1 |
| `dumbbell-1` | Halter | personal | 0.28 × 0.14 × 0.14 | blender-script | `egg.gym` | P2 |
| `dumbbell-2` | Halter | personal | 0.28 × 0.14 × 0.14 | blender-script | — | P2 |
| `bottle` | Garrafa de água | personal | 0.09 × 0.27 × 0.09 | procedural | — | P2 |
| `rug` | Tapete | lounge | 2.2 × 0.018 × 1.45 | procedural | — | P1 |
| `sofa` | Sofá | lounge | 1.85 × 0.85 × 0.88 | blender-script | — | P1 |
| `blanket` | Manta roxa | lounge | 0.42 × 0.54 × 0.35 | blender-script | — | P1 |
| `pillow` | Almofada | lounge | 0.35 × 0.35 × 0.16 | blender-script | — | P1 |
| `coffee-table` | Mesa de centro | lounge | 0.9 × 0.38 × 0.5 | procedural | — | P1 |
| `table-books` | Livros da mesa de centro | lounge | 0.22 × 0.055 × 0.18 | procedural | — | P1 |
| `table-plant` | Planta da mesa de centro | lounge | 0.19 × 0.25 × 0.19 | blender-script | — | P1 |
| `main-light` | Luz principal (sem teto) | environment | 0 × 0 × 0 | light | — | P1 |
| `sun` | Luz natural | environment | 0 × 0 × 0 | light | — | P1 |
| `seasonal-props` | Decoração temática | environment | 0 × 0 × 0 | system | — | P2 |

## 4. Materiais

| ID | Cor | Roughness | Metalness |
|---|---|---:|---:|
| `black` | `#101014` | 0.65 | 0.1 |
| `graphite` | `#27272E` | 0.8 | 0.05 |
| `wood` | `#806044` | 0.75 | 0 |
| `purple` | `#7C3AED` | 0.5 | 0 |
| `lavender` | `#A78BFA` | 0.6 | 0 |
| `white` | `#EDEDED` | 0.6 | 0 |
| `leaf` | `#496B42` | 0.85 | 0 |
| `leafLight` | `#74934E` | 0.85 | 0 |
| `metal` | `#555560` | 0.4 | 0.65 |
| `glass` | `#8CA9BE` | 0.2 | 0 |
| `fabric` | `#39343F` | 0.95 | 0 |
| `warm` | `#FFD5A1` | 0.5 | 0 |
| `screen` | `#171525` | 0.35 | 0 |
| `soil` | `#443327` | 1 | 0 |
| `gold` | `#B68A49` | 0.4 | 0.6 |

Vidro com transparência controlada; testar ordenação e desempenho. Telas e LEDs utilizam emissividade configurada em runtime, sem gravar a cor RGB definitiva nos modelos. Madeira pode ser procedural ou textura original pequena. Vegetação facetada, sem transparência de folhas quando possível.

## 5. Contratos de interação

| Ação | Resultado |
|---|---|
| `content.projects` | Projetos |
| `content.terminal` | Terminal simulado |
| `content.experience` | Experiência |
| `content.github` | GitHub e dashboard |
| `audio.controls` | Reprodução, pausa e volume (opt-in) |
| `lighting.toggleDesk` | Alternar luz de mesa |
| `content.contact` | Contato |
| `content.resume` | Currículo |
| `content.architecture` | Stack e fluxo de arquitetura |
| `lighting.rgbControls` | Selecionar cor RGB |
| `environment.controls` | Clima simulado e horário |
| `plants.water` | Rega das ervas da janela: regador, água, murchar e voltar |
| `content.education` | Formação |
| `egg.botafogo` | Modo alvinegro |
| `content.about` | Sobre mim |
| `egg.junimo` | Animação surpresa |
| `lighting.toggleMain` | Alternar luz principal independente do RGB e do sol |

O dispatcher deve aceitar apenas ações registradas. Seleção por raycast em meshes ou proxy de clique, resolvendo o ID do grupo ancestral; objetos filhos com ação própria têm precedência. Navegação rápida e teclado acionam os mesmos handlers. Easter eggs não bloqueiam conteúdo. Modo foco usa a visão geral/sofá e esconde interface não essencial, sem exigir clique no sofá.

## 6. Produção e exportação

1. Gerar blockout de todos os P1 com caixas e cilindros; não bloquear a cena por falta de GLB.
2. Validar enquadramento ortográfico, janela com abertura real, circulação, posição das telas e legibilidade mobile.
3. Criar meshes procedurais com bevels discretos, normais facetadas onde adequado e instancing para livros, LEDs, tábuas e lâminas.
4. Gerar modelos complexos por scripts Blender; aplicar transforms, orientar +Z, centralizar pivô inferior e exportar GLB com materiais simples. Ajustar pivôs de folhagens pendentes e manta após inspeção.
5. Substituir placeholders mantendo os IDs e transforms; cachear modelos e compartilhar geometrias quando possível.
6. Adicionar animações, interações, iluminação, áudio e testes de regressão visual.

## 7. Metas iniciais de desempenho (a validar)

- Cena base: até 120 mil triângulos visíveis em desktop e 60 mil em mobile; medir em vez de assumir.
- Meta de transferência inicial de modelos e texturas: até 5 MB comprimidos, com carregamento progressivo de detalhes e áudio.
- Texturas normalmente 512–1024 px; atlas e compressão quando vantajosos; evitar sombras dinâmicas em todas as luzes.
- Instancing, níveis de detalhe e limite de pixel ratio no mobile; pausar animações em aba oculta e respeitar redução de movimento.
- Objetivo: 60 FPS em desktop representativo, 30 FPS em mobile representativo, sem garantia até testes em hardware real.

## 8. Critérios de aceite do inventário

- IDs únicos, pais existentes, materiais válidos e ações registradas.
- Cada asset P1 possui fallback procedural e dimensões coerentes.
- Modelos finais mantêm orientação, pivô e escala definidos.
- Nenhum objeto bloqueia permanentemente o conteúdo principal; confirmar por render e raycast.
- Texturas pessoais e referências culturais são aprovadas e licenciadas quando necessário. Não usar fotos pessoais inventadas nem expor dados privados.
- GLBs gerados e inspecionados, com licenças registradas se houver dependências externas.

## 9. Pendências

Este documento e o JSON não implementam renderização, não geram modelos, não testam colisões e não comprovam desempenho. A planta de referência é conceitual; ajustes de coordenadas no blockout são esperados. A escolha de scripts Blender versus modelo procedural poderá ser refinada sem mudar IDs. A decoração sazonal, áudios licenciados, texturas de telas e conteúdo profissional terão inventários específicos na implementação.
