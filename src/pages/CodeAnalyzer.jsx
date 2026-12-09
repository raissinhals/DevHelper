
import { useState } from 'react';
import { Code2, Info, ClipboardCheck } from 'lucide-react';
import { saveAnalysis } from '../services/history.js';
import styles from './CodeAnalyzer.module.scss';

export default function CodeAnalyzer() {
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState('');
  const [result, setResult] = useState('');

  function analyze() {
    if (!code.trim()) return;

    const text =
      'Código registrado para análise. O serviço de IA ainda não está conectado; nenhuma revisão automática foi realizada.';

    setResult(text);

    saveAnalysis({
      language,
      code: code.slice(0, 10000),
      result: text,
    });
  }

  return (
    <div className={styles.page}>
      <header>
        <h1>Analisador de Código</h1>
        <p>Prepare seu código para receber uma análise com IA.</p>
      </header>

      <div className={styles.layout}>
        <section className={styles.editorCard}>
          <div className={styles.cardHeader}>
            <span>
              <Code2 size={19} />
              Editor
            </span>

            <label>
              LINGUAGEM
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="csharp">C#</option>
                <option value="typescript">TypeScript</option>
              </select>
            </label>
          </div>

          <textarea
            aria-label="Código para analisar"
            spellCheck={false}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={`// Cole seu código aqui...

function hello() {
  console.log("Olá, DevHelper!");
}`}
          />

          <div className={styles.actions}>
            <span>{code.length} caracteres</span>

            <button onClick={analyze} disabled={!code.trim()}>
              <Code2 size={18} />
              Analisar código
            </button>
          </div>
        </section>

        <section className={styles.resultCard}>
          <div className={styles.resultHeader}>
            <ClipboardCheck size={20} />
            <h2>Resultado da análise</h2>
          </div>

          {result ? (
            <p className={styles.resultText}>{result}</p>
          ) : (
            <div className={styles.empty}>
              <Code2 size={40} />
              <h3>Aguardando código</h3>
              <p>
                Cole um trecho no editor e clique em Analisar código.
              </p>
            </div>
          )}

          <div className={styles.hint}>
            <Info size={16} />
            <span>
              O resultado é demonstrativo. A análise real será
              habilitada com Ollama.
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
