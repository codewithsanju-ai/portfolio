import { useEffect, useState } from 'react';

const EMPTY = [''];

export default function Typewriter({ words = [] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState('');
  const [del, setDel] = useState(false);
  const list = words.length ? words : EMPTY;
  useEffect(() => {
    const word = list[i % list.length];
    let t;
    if (!del && text === word) t = setTimeout(() => setDel(true), 1400);
    else if (del && text === '') { setDel(false); setI((v) => v + 1); }
    else t = setTimeout(() => setText(del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)), del ? 35 : 75);
    return () => clearTimeout(t);
  }, [text, del, i, list]);
  return <span className="typed">{text}<i className="caret" /></span>;
}
