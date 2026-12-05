# Escopo fechado — Portfólio interativo 3D

**Versão:** 1.0 · **Data:** 04/12/2026  
**Etapa:** planejamento, sem implementação

## 1. Visão do produto

Criar um portfólio pessoal de engenharia de software em formato de escritório virtual 3D. O ambiente deve apresentar projetos, experiência, formação, competências e contato, ao mesmo tempo que expressa a personalidade do proprietário por meio de objetos, referências culturais e interações ambientais.

A experiência deve ser memorável sem comprometer a rapidez de acesso às informações profissionais. O escritório será um único cômodo em formato de diorama expandido: um espaço completo, com piso e duas paredes principais, aberto nas demais faces para facilitar a visualização.

## 2. Objetivos

- Demonstrar capacidade técnica e criatividade por meio do próprio portfólio.
- Apresentar projetos reais e respectivas decisões de engenharia.
- Construir uma identidade visual pessoal, reconhecível e não genérica.
- Permitir exploração livre e acesso direto ao conteúdo.
- Oferecer uma experiência responsiva, acessível e utilizável mesmo sem WebGL.

## 3. Direção artística e layout

Estética 3D estilizada premium, moderna, tecnológica e aconchegante, evitando excesso de neon, aparência infantil ou decoração gamer exagerada. Perspectiva isométrica ou ortográfica oblíqua, com composição de diorama e espaço suficiente entre os objetos.

### 3.1 Paleta

| Cor | Referência proposta | Aplicação |
|---|---|---|
| Preto | `#101014` | Estrutura e mobiliário |
| Grafite | `#24242E` | Paredes e superfícies secundárias |
| Roxo | `#7C3AED` | Iluminação e destaques |
| Lavanda | `#C4B5FD` | Detalhes e indicadores |
| Verde natural | `#55744A` | Plantas e contraste |

Os valores exatos poderão ser refinados na direção de arte, preservando preto e roxo como identidade principal.

### 3.2 Zonas do escritório

| Zona | Composição |
|---|---|
| Setup principal | Notebook, monitor grande, monitor pequeno adicional, tela grande suspensa acima do monitor, mesa, cadeira, teclado, mouse, luminária e caixa de som |
| Infraestrutura | Rack de servidores, equipamentos de rede, gabinete e LEDs RGB |
| Identidade pessoal | Estante, diploma, referências ao Botafogo, Stardew Valley e viagens no tempo |
| Natureza e academia | Janela, pequena horta, vasos, halteres e garrafa de água |
| Parede funcional | Interruptor, tela suspensa, relógio e decoração sazonal |

O setup deve ter organização visual e cabeamento discreto. A posição exata dos móveis e as dimensões serão definidas na prototipação visual, sem ampliar o número de cômodos.

## 4. Conteúdo profissional e mapa de interações

| Objeto | Ação principal | Resultado |
|---|---|---|
| Monitor principal | Selecionar | Galeria de projetos, detalhes e estudos de caso |
| Monitor pequeno | Selecionar | Terminal opcional |
| Notebook | Selecionar | Experiência profissional e trajetória |
| Tela suspensa | Selecionar | GitHub e alternância de informações ambientais |
| Rack de servidores | Selecionar | Stack, arquitetura e infraestrutura |
| Diploma / estante | Selecionar | Formação acadêmica e conhecimentos |
| Porta-retrato / objeto pessoal | Selecionar | Sobre mim e interesses |
| Celular | Selecionar | Contato e redes profissionais |
| Pasta de documentos | Selecionar | Visualização ou download do currículo |
| Interruptor | Acionar | Liga/desliga a iluminação interna principal |
| Luminária | Acionar | Liga/desliga a luz da mesa, independentemente |
| Gabinete / controlador RGB | Selecionar | Personalização de iluminação RGB |
| Caixa de som | Selecionar | Reprodução, pausa e volume do áudio |
| Janela | Selecionar | Controles de clima e horário simulados |
| Relógio | Interagir | Easter egg de viagem no tempo |
| Plantas | Interagir | Rega e animação de crescimento |
| Camisa ou quadro do Botafogo | Interagir | Easter egg alvinegro |
| Junimo escondido | Descobrir | Animação surpresa |

Nem todo objeto decorativo precisa ser clicável. Objetos interativos devem apresentar feedback visual discreto. A distribuição acima é a referência funcional adotada neste documento.

### 4.1 Projetos

Cada projeto deve permitir apresentar, quando disponível: nome, descrição, problema, solução, papel desempenhado, tecnologias, arquitetura, imagens, resultados verificáveis e links públicos. Informações confidenciais devem ser omitidas ou anonimizadas; dados simulados devem ser identificados.

O conteúdo deverá ser mantido separadamente da cena 3D para reaproveitamento no modo clássico. Não se exige uma lista fixa de projetos para a primeira entrega; a seleção de conteúdo ocorrerá durante a produção.

## 5. Requisitos funcionais obrigatórios

| ID | Requisito | Critério de aceite |
|---|---|---|
| RF-01 | Escritório 3D em Three.js | Cena navegável com mobiliário e zonas definidos neste escopo |
| RF-02 | Câmera cinematográfica | Seleção de objetos aproxima e enquadra a região; retorno à visão geral disponível |
| RF-03 | Exploração livre | Rotação e zoom limitados, sem atravessar o cenário ou perder a referência espacial |
| RF-04 | Navegação rápida | Atalhos para apresentação, projetos, experiência, stack, formação, currículo e contato |
| RF-05 | Modo clássico | Acesso às mesmas informações profissionais essenciais sem depender do 3D |
| RF-06 | Responsividade | Navegação por mouse e toque; layout legível em desktop e celular |
| RF-07 | Construção animada | Entrada apresenta montagem do escritório, com opção de pular e sem bloquear acesso essencial |
| RF-08 | Ciclo dia/noite | Luz natural e ambiente externo acompanham horário local; mudanças graduais e retorno ao modo automático após simulação |
| RF-09 | Ambiente dinâmico | Janela com clima simulado, nuvens, chuva, vapor do café, ventiladores e LEDs animados |
| RF-10 | Interruptor físico | Controla apenas iluminação interna principal, sem interromper ciclo natural ou RGB |
| RF-11 | Personalização RGB | Permite escolher cores e predefinições; roxo como padrão |
| RF-12 | Som ambiente | Reprodução mediante ação do visitante, com pausa, volume e opção de silenciar |
| RF-13 | Modo foco / lo-fi | Oculta elementos dispensáveis da interface, mantém ambiente animado e áudio opcional; saída fácil |
| RF-14 | Decoração temática | Alterações sazonais de objetos e luzes sem impedir interações normais |
| RF-15 | Terminal opcional | Terminal simulado com ajuda, histórico e comandos para acessar informações públicas; nenhuma seção exige seu uso |
| RF-16 | Servidor interativo | Exibe tecnologias e diagramas de arquitetura, com visualização de fluxo de dados em pelo menos um projeto |
| RF-17 | Integração GitHub | Exibe informações públicas disponíveis, com estado alternativo caso a integração falhe |
| RF-18 | Easter eggs | Inclui referências pessoais descobertas por interação, sem bloquear conteúdo profissional |
| RF-19 | Identidade pessoal | Inclui referências ao Botafogo, academia, cultivo de plantas, Stardew Valley e viagens no tempo |
| RF-20 | Conteúdo profissional | Apresenta sobre mim, projetos, experiência, formação, competências, currículo e contato |

## 6. Comportamentos detalhados

### 6.1 Navegação e câmera

A visão inicial apresenta o escritório inteiro. O usuário pode selecionar um objeto diretamente ou utilizar o menu rápido. A câmera realiza uma transição até um enquadramento apropriado e o conteúdo é exibido em interface legível, integrada visualmente ao ambiente. Um controle de voltar restaura a visão geral. Durante transições, novas ações devem ser tratadas sem deixar a câmera em estado inválido.

O conteúdo pode ser apresentado por painéis HTML associados aos objetos, inclusive sobre as telas dos monitores. Não será necessário implementar um sistema operacional completo ou renderizar todo o texto dentro de texturas 3D.

### 6.2 Iluminação, clima e som

- O horário local do visitante determina o ciclo natural por padrão.
- O interruptor da parede controla a luz principal; luminária e RGB são independentes.
- O relógio permite simular outros horários; a opção automática restaura a sincronização.
- O clima é simulado, sem dependência obrigatória de API meteorológica.
- Áudio ambiente sem gênero musical obrigatório; utilizar faixas e efeitos devidamente licenciados.
- Áudio desligado na entrada; preferências de volume, RGB e iluminação podem ser persistidas localmente.

### 6.3 Terminal

Comandos iniciais propostos: `help`, `about`, `projects`, `experience`, `stack`, `github`, `contact`, `clear` e comandos secretos. O terminal executa exclusivamente ações predefinidas do portfólio, sem acesso a shell, arquivos do servidor ou execução arbitrária de código.

### 6.4 GitHub e tela suspensa

A tela grande acima do monitor apresenta contribuições, repositórios públicos ou outros indicadores efetivamente disponíveis. Também pode alternar para relógio ou visualização ambiental no modo foco. Falhas, limites de API e dados indisponíveis não devem impedir o carregamento do escritório. Nenhum token privado será exposto ao navegador.

### 6.5 Identidade pessoal e easter eggs

| Referência | Elemento | Interação prevista |
|---|---|---|
| Botafogo | Camisa, quadro ou bandeira discreta | Alternar iluminação para preto e branco |
| Academia | Halteres e garrafa de água | Pequena animação surpresa |
| Plantas | Horta na janela e vasos | Rega e crescimento estilizado |
| Stardew Valley | Junimo, galinha ou referência pixel art | Descoberta de animação escondida |
| Viagem no tempo | Relógio retrô ou ampulheta | Alterar horário simulado do escritório |

As representações finais deverão respeitar licenças e direitos de terceiros. Não haverá dependência de imagens pessoais ou fotografias não fornecidas.

### 6.6 Decoração temática

Prever pelo menos um conjunto sazonal inicial, com possibilidade de expansão por configuração. Natal e Halloween são exemplos propostos, sujeitos à definição artística. A decoração não deve alterar rotas de navegação ou esconder objetos essenciais.

## 7. Experiência mobile e acessibilidade

- Controles por toque, sem depender exclusivamente de hover ou teclado.
- Enquadramentos e nível de detalhes ajustados à tela e ao desempenho do dispositivo.
- Menu rápido e modo clássico acessíveis desde a entrada.
- Navegação profissional por teclado, foco visível e controles identificados.
- Respeitar preferência por movimento reduzido, oferecendo transições simplificadas e opção de pular animações.
- Não depender exclusivamente de cor, som ou descoberta de easter eggs para transmitir informações.
- Disponibilizar fallback para WebGL indisponível ou falha de carregamento.

## 8. Diretrizes técnicas e requisitos não funcionais

**Three.js é o motor 3D confirmado.** Framework de aplicação, bibliotecas auxiliares e estratégia final de modelagem não estão fechados neste escopo.

| Área | Diretriz |
|---|---|
| Desempenho | Carregamento progressivo, modelos e texturas otimizados, redução adaptativa de qualidade e pausa de renderização desnecessária |
| Renderização | Evitar sombras, reflexos e efeitos de alto custo em dispositivos limitados |
| Conteúdo | Dados profissionais independentes da cena e reutilizados no modo clássico |
| SEO | Conteúdo profissional indexável, metadados e links acessíveis |
| Segurança | Não expor credenciais; terminal restrito a comandos simulados; integração externa com tratamento de falhas |
| Privacidade | Preferências locais sem exigir cadastro; não publicar dados privados sem autorização |
| Assets | Modelos, texturas, fontes e áudio com origem e licença verificadas |
| Manutenção | Objetos, interações, temas e conteúdo organizados de maneira modular |
| Compatibilidade | Testar em navegadores modernos de desktop e celular com fallback funcional |

Metas numéricas de carregamento, FPS e tamanho de assets serão fixadas após o protótipo e medições em dispositivos representativos. A qualidade visual não deve inviabilizar a navegação.

## 9. Fora do escopo da versão 1.0

- Mundo aberto, personagem controlável, física de jogos ou múltiplos cômodos.
- Sistema operacional virtual completo e terminal com execução real de comandos.
- Multiplayer, autenticação, perfis de visitantes ou ranking online.
- Sistema formal de conquistas e minigames completos.
- Integração meteorológica em tempo real, inteligência artificial ou backend próprio obrigatório.
- Modelagem hiper-realista ou reprodução fiel de um cômodo físico.
- Painel administrativo/CMS completo.

Esses itens não impedem expansão futura, mas não fazem parte dos critérios de entrega desta versão.

## 10. Etapas de produção

| Etapa | Entrega |
|---|---|
| 1. Direção de arte | Imagem conceitual, composição do diorama, layout e inventário de assets |
| 2. Fundação | Cena Three.js, câmera, iluminação básica, objetos principais e navegação |
| 3. Conteúdo | Projetos, experiência, formação, stack, contato, currículo e modo clássico |
| 4. Ambiente | Ciclo dia/noite, clima simulado, interruptor, áudio, RGB e modo foco |
| 5. Personalização | Objetos pessoais, easter eggs, decoração temática, terminal e GitHub |
| 6. Finalização | Construção animada, otimização, acessibilidade, mobile, testes e publicação |

A divisão em etapas organiza o desenvolvimento; todas as funcionalidades obrigatórias continuam pertencendo ao escopo fechado, mesmo quando desenvolvidas posteriormente.

## 11. Critérios gerais de conclusão

- Todos os requisitos RF-01 a RF-20 atendidos e testados.
- Informações essenciais acessíveis diretamente no modo 3D e no modo clássico.
- Fluxos de câmera e retorno funcionando sem estados bloqueados.
- Ciclo natural, iluminação manual, RGB e áudio operando independentemente.
- Identidade pessoal reconhecível, sem comprometer a apresentação profissional.
- Experiência mobile e fallback validados.
- Integração GitHub tolerante a indisponibilidade.
- Assets licenciados, informações profissionais revisadas e links verificados.

## 12. Premissas e decisões de detalhamento

Este documento consolida as funcionalidades selecionadas e os detalhes pessoais informados. Para fechar o escopo funcional, foram adotadas como premissas: câmera limitada com retorno à visão geral, painéis legíveis em vez de um sistema operacional completo, clima simulado, áudio inicialmente desligado e preferências locais. A tela suspensa foi destinada ao GitHub e a informações ambientais; os demais objetos seguem o mapa de interações proposto.

O terminal é obrigatório como recurso disponível, mas opcional para o visitante. Os detalhes de cada easter egg, a lista de datas temáticas, as dimensões do cômodo, os modelos 3D específicos e as bibliotecas complementares serão refinados durante a produção, sem alterar o escopo funcional. Não foi presumida nenhuma especificação adicional a partir da descrição interrompida do setup dos sonhos.

Novas funcionalidades ou mudanças estruturais deverão ser avaliadas como revisão de escopo.
