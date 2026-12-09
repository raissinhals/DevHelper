import { useState } from "react";
import { Clock3, Trash2, Code2 } from "lucide-react";
import { clearHistory, getHistory } from "../services/history.js";
import styles from "./History.module.scss";
export default function History() {
  const [items, setItems] = useState(getHistory);
  function clear() {
    clearHistory();
    setItems([]);
  }
  return (
    <div className={styles.page}>
      <header>
        <div>
          <h1>Histórico</h1>
          <p>Registros de análises salvos localmente neste navegador.</p>
        </div>
        {items.length > 0 && (
          <button onClick={clear}>
            <Trash2 size={16} /> Limpar histórico
          </button>
        )}
      </header>
      {items.length === 0 ? (
        <div className={styles.empty}>
          <Clock3 size={42} />
          <h2>Nenhuma análise registrada</h2>
          <p>Os códigos enviados pelo analisador aparecerão aqui.</p>
        </div>
      ) : (
        <div className={styles.list}>
          {items.map((item) => (
            <article className={styles.item} key={item.id}>
              <div className={styles.itemHeader}>
                <span>
                  <Code2 size={16} />
                  {item.language}
                </span>
                <time>{new Date(item.date).toLocaleString("pt-BR")}</time>
              </div>
              <pre>{item.code}</pre>
              <p>{item.result}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
