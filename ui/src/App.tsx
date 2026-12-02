import { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
// Provided by the Kiro Crew host at runtime (import map); never bundled.
import { useChatLauncher, useNotify } from '@kirocrew/app-sdk';

type Key = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '*' | '0' | '#';
const KEYS: { k: Key; word: string }[] = [
  { k: '1', word: 'yes' }, { k: '2', word: 'repeat' }, { k: '3', word: 'next task' },
  { k: '4', word: 'slower' }, { k: '5', word: 'where am I' }, { k: '6', word: 'what changed' },
  { k: '7', word: 'read code' }, { k: '8', word: 'speak rule' }, { k: '9', word: 'stop' },
  { k: '*', word: 'back' }, { k: '0', word: 'help' }, { k: '#', word: 'confirm' },
];
const AGENT = 'booth-operator';

/** Speak one short line with the browser voice. Every line stays under 20 words. */
function say(line: string, rate = 1) {
  const s = window.speechSynthesis;
  if (!s) return;
  s.cancel();
  const u = new SpeechSynthesisUtterance(line);
  u.lang = 'en-IN';
  u.rate = rate;
  s.speak(u);
}

export default function CodeBooth() {
  const launch = useChatLauncher() as unknown as (opts: { agent?: string; message?: string }) => void;
  const notify = useNotify() as unknown as (text: string) => void;
  const [rule, setRule] = useState('');
  const [pending, setPending] = useState<string | null>(null);
  const [locked, setLocked] = useState<string[]>([]);
  const [caption, setCaption] = useState('Lift the line: press any key.');
  const [rate, setRate] = useState(1);
  const last = useRef(caption);
  const input = useRef<HTMLInputElement>(null);

  const speak = useCallback(
    (line: string) => {
      last.current = line;
      setCaption(line);
      say(line, rate);
    },
    [rate],
  );

  const ask = useCallback(
    (message: string) => {
      launch({ agent: AGENT, message });
      notify('Sent to the booth operator.');
    },
    [launch, notify],
  );

  const press = useCallback(
    (k: Key) => {
      switch (k) {
        case '8':
          speak('Type or dictate your rule, then press 1 to lock it.');
          input.current?.focus();
          return;
        case '1':
        case '#':
          if (!pending) return speak('Nothing to approve.');
          setLocked((l) => [...l, pending]);
          ask(`Lock this spoken rule as a test, then confirm in one line: "${pending}"`);
          setPending(null);
          return speak('Rule locked. The operator cannot edit it. Press 3 to build.');
        case '3':
          if (!locked.length) return speak('No rule yet. Press 8 and say what done means.');
          ask('Run the next task. Build until every locked rule passes, then run the screen-free check. Report in two short lines.');
          return speak('The operator is working. Press 9 to stop.');
        case '9':
          window.speechSynthesis?.cancel();
          return speak('Stopped.');
        case '2':
          return say(last.current, rate);
        case '4': {
          const r = rate === 1 ? 0.85 : rate === 0.85 ? 0.7 : 1;
          setRate(r);
          return speak(r === 1 ? 'Normal speed.' : 'Slower.');
        }
        case '5':
          return speak(`${locked.length} rule${locked.length === 1 ? '' : 's'} locked.`);
        case '6':
          return ask('What changed since my last task? One sentence under 20 words.');
        case '7':
          return ask('Read the code you changed, one line at a time, symbols spoken by name.');
        case '0':
          return speak('1 yes. 2 repeat. 3 build. 4 slower. 5 where. 6 changed. 7 read code. 8 rule. 9 stop.');
        case '*':
          setPending(null);
          return speak('Back.');
      }
    },
    [ask, locked.length, pending, rate, speak],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      const k = (e.key === 'Enter' && e.code === 'NumpadEnter' ? '#' : e.key) as Key;
      if (KEYS.some((x) => x.k === k)) {
        e.preventDefault();
        press(k);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [press]);

  return (
    <main style={{ maxWidth: 520, margin: '0 auto', padding: 16, fontFamily: 'system-ui, sans-serif' }} aria-labelledby="cb-title">
      <header style={{ background: '#111', color: '#ffd84d', borderRadius: 10, padding: 12, textAlign: 'center' }}>
        <h1 id="cb-title" style={{ margin: 0, fontFamily: 'ui-monospace, monospace', letterSpacing: 2 }}>STD · ISD · PCO <span style={{ color: '#fff' }}>CODE</span></h1>
        <p style={{ margin: '4px 0 0', color: '#ddd' }}>Speak the rule. The rule decides.</p>
      </header>
      <p aria-live="polite" style={{ background: '#111', color: '#fff', padding: 12, borderRadius: 8, minHeight: 48 }}>{caption}</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const t = rule.trim();
          if (!t) return;
          setPending(t);
          setRule('');
          speak(`You said: ${t}. Press 1 to lock it.`);
        }}
        style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 6 }}
      >
        <label htmlFor="cb-rule" style={{ gridColumn: '1 / -1', fontWeight: 600 }}>Your "done" rule</label>
        <input id="cb-rule" ref={input} value={rule} onChange={(e) => setRule(e.target.value)} placeholder="When I press 2 the app repeats the last answer" style={{ padding: 8 }} />
        <button type="submit">Read back</button>
      </form>
      <div role="group" aria-label="Keypad" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 12 }}>
        {KEYS.map(({ k, word }) => (
          <button key={k} type="button" aria-label={`${k === '*' ? 'star' : k === '#' ? 'hash' : k}, ${word}`} onClick={() => press(k)} style={{ padding: 12, fontSize: 24, borderRadius: 10, background: '#262626', color: '#fff', border: '2px solid #000' }}>
            <span aria-hidden="true">{k}</span>
            <small aria-hidden="true" style={{ display: 'block', fontSize: 12, color: '#bbb' }}>{word}</small>
          </button>
        ))}
      </div>
      <section aria-labelledby="cb-rules" style={{ marginTop: 12 }}>
        <h2 id="cb-rules" style={{ fontSize: 16 }}>Locked rules</h2>
        {locked.length ? <ol>{locked.map((r, i) => <li key={i}>{r}</li>)}</ol> : <p>None yet. Press 8.</p>}
      </section>
    </main>
  );
}

/** Mount function, for hosts that call `mount(element)` instead of rendering the default export. */
export function mount(el: HTMLElement) {
  const root = createRoot(el);
  root.render(<CodeBooth />);
  return () => root.unmount();
}
