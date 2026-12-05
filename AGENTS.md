# Instruções para agentes de desenvolvimento

Leia nesta ordem: docs/SCOPE.md, docs/ARCHITECTURE.md, docs/ART_DIRECTION.md, docs/ASSETS.md, docs/INTERACTIONS.md, docs/ROADMAP.md e src/config/office-layout.json. Consulte as imagens em docs/references.

- Trabalhe por fase, começando F1, depois F2. Não implemente todas as features de uma vez.
- Three.js puro, sem React Three Fiber. Engine independente de React; UI e modo clássico compartilham conteúdo e dispatcher.
- Layout JSON é fonte única de IDs, transforms, materiais e hierarquia. Metros, Y para cima, +Z frente; pivô inferior central; filhos locais; nunca escalar grupo pai pelas dimensões.
- Não baixar assets pagos. GLBs planejados não existem; use placeholders no blockout. Não confunda concept art com geometria ou textura final.
- Preserve escopo e identidade; alterações visuais significativas exigem validação do usuário. Registre decisões e limitações.
- Sem shell real no terminal, sem tokens GitHub no cliente, áudio somente após gesto. Fallback clássico e reduced motion obrigatórios.
- Não invente currículo, métricas, experiências ou dados de clientes. Use placeholders claramente identificados no desenvolvimento.
- Antes de finalizar uma fase, execute verificações disponíveis, informe comandos/resultados e atualize checklist somente para itens comprovados.
- Primeiro objetivo: inicializar dependências compatíveis e criar cena ortográfica de blockout com base, piso, duas paredes e janela. Depois montar mobiliário. Não marque fase concluída sem rodar e inspecionar a cena.

## Estado atual (0.1.0)
Leia `docs/IMPLEMENTATION_STATUS.md` antes de qualquer mudança. O código inicial existe; não reinicialize o projeto. Instale dependências, valide o build e compare a cena com as imagens aprovadas. Preserve os documentos originais como requisitos e registre divergências no status. Não invente dados profissionais ou links.
