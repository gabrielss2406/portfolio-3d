import {useState} from 'react';

type Props = {history: string[]; run: (command: string) => void};

export function Terminal({history, run}: Props) {
  const [command, setCommand] = useState('');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setCommand('');
    run(command);
  }

  return (
    <div className="terminal">
      <div aria-live="polite">
        {history.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
      <form onSubmit={submit}>
        <label htmlFor="cmd">$</label>
        <input id="cmd" value={command} onChange={e => setCommand(e.target.value)} autoComplete="off" />
        <button className="btn">Executar</button>
      </form>
    </div>
  );
}
