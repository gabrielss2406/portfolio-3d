# Música

Sem arquivos aqui, o escritório toca um lo-fi gerado no navegador (`src/state/music.ts`).

Para tocar faixas suas (ou com licença livre), coloque os `.mp3`/`.ogg`/`.m4a`/`.wav` nesta pasta e liste os nomes em `playlist.json`:

```json
["faixa-1.mp3", "faixa-2.mp3"]
```

As faixas tocam em sequência e em loop. Se a lista estiver vazia ou um arquivo falhar, volta o lo-fi gerado. Só use música que você tem direito de distribuir: esta pasta vai para o repositório público.
