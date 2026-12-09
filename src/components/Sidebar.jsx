import {
  Bot,
  LayoutDashboard,
  MessageSquareText,
  Code2,
  History,
  X,
  Sparkles,
} from "lucide-react";
import styles from "./Sidebar.module.scss";
const links = [
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { id: "chat", label: "Chat IA", Icon: MessageSquareText },
  { id: "analyzer", label: "Analisar código", Icon: Code2 },
  { id: "history", label: "Histórico", Icon: History },
];
export default function Sidebar({ page, navigate, open, close }) {
  return (
    <>
      {open && (
        <button
          className={styles.overlay}
          aria-label="Fechar menu"
          onClick={close}
        />
      )}
      <aside className={`${styles.sidebar} ${open ? styles.open : ""}`}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <Bot size={25} />
          </div>
          <div>
            <strong>DevHelper</strong>
            <small>AI Developer Assistant</small>
          </div>
          <button className={styles.close} onClick={close} aria-label="Fechar">
            <X size={20} />
          </button>
        </div>
        <p className={styles.section}>WORKSPACE</p>
        <nav aria-label="Navegação principal">
          {links.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => navigate(id)}
              className={`${styles.link} ${page === id ? styles.active : ""}`}
              aria-current={page === id ? "page" : undefined}
            >
              <Icon size={19} />
              {label}
            </button>
          ))}
        </nav>
        <div className={styles.footer}>
          <Sparkles size={18} />
          <div>
            <strong>IA local e gratuita</strong>
            <span>Integração Ollama em breve</span>
          </div>
        </div>
      </aside>
    </>
  );
}
