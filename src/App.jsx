import { useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "./components/Sidebar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ChatAI from "./pages/ChatAI.jsx";
import CodeAnalyzer from "./pages/CodeAnalyzer.jsx";
import History from "./pages/History.jsx";
import styles from "./App.module.scss";
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = (target) => {
    setPage(target);
    setMenuOpen(false);
  };
  const content = {
    dashboard: <Dashboard navigate={navigate} />,
    chat: <ChatAI />,
    analyzer: <CodeAnalyzer />,
    history: <History />,
  };
  return (
    <div className={styles.app}>
      <Sidebar
        page={page}
        navigate={navigate}
        open={menuOpen}
        close={() => setMenuOpen(false)}
      />
      <div className={styles.workspace}>
        <header className={styles.topbar}>
          <button
            className={styles.menuButton}
            aria-label="Abrir menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={23} />
          </button>
          <span>
            Workspace{" "}
            <strong>
              /{" "}
              {
                {
                  dashboard: "Visão geral",
                  chat: "Chat IA",
                  analyzer: "Analisador",
                  history: "Histórico",
                }[page]
              }
            </strong>
          </span>
          <span className={styles.status}>
            <span className={styles.dot} /> IA não conectada
          </span>
        </header>
        <main className={styles.main}>{content[page]}</main>
      </div>
    </div>
  );
}
