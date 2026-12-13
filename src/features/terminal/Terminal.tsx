import {useEffect, useId, useRef, useState} from 'react';

type Props = {history: string[]; run: (command: string) => void};

export function Terminal({history, run}: Props) {
  const [command, setCommand] = useState('');
  const submitted = useRef<string[]>([]);
  const cursor = useRef(0);
  const draft = useRef('');
  const output = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  useEffect(() => {
    if (output.current) output.current.scrollTop = output.current.scrollHeight;
  }, [history]);

  function execute(value: string) {
    if (!value.trim()) return;
    submitted.current.push(value);
    cursor.current = submitted.current.length;
    draft.current = '';
    setCommand('');
    run(value);
  }

  return (
    <div className="terminal">
      <div className="terminal-output" ref={output} role="log" aria-label="Saída do terminal" aria-live="polite" tabIndex={0}>
        {history.map((line, i) => <div key={i}>{line}</div>)}
      </div>
      <div className="terminal-shortcuts" aria-label="Comandos rápidos">
        {['help', 'projects', 'about', 'contact', 'clear'].map(value => (
          <button type="button" key={value} onClick={() => execute(value)}>{value}</button>
        ))}
      </div>
      <form onSubmit={e => {e.preventDefault(); execute(command);}}>
        <label htmlFor={id} aria-label="Comando">$</label>
        <input ref={input} id={id} aria-label="Comando do terminal" value={command}
          onChange={e => setCommand(e.target.value)} autoComplete="off" autoCapitalize="none"
          autoCorrect="off" spellCheck={false} enterKeyHint="send"
          onKeyDown={e => {
            if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
            e.preventDefault();
            if (cursor.current === submitted.current.length) draft.current = command;
            cursor.current = Math.max(0, Math.min(submitted.current.length, cursor.current + (e.key === 'ArrowUp' ? -1 : 1)));
            setCommand(submitted.current[cursor.current] ?? draft.current);
          }} />
        <button className="btn" type="submit">Executar</button>
      </form>
    </div>
  );
}
