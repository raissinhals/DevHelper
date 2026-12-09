import { useState } from 'react';
import { Bot, Send, UserRound, Info } from 'lucide-react';
import styles from './ChatAI.module.scss';

export default function ChatAI() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  function send(e) {
    e.preventDefault();
    const value = input.trim();

    if (!value) return;

    setMessages((prev) => [
      ...prev,
      { role: 'user', content: value },
      {
        role: 'assistant',
        content:
          'O modelo de IA ainda não está conectado. Na próxima etapa, esta mensagem será enviada à API .NET e ao Ollama.',
      },
    ]);
    setInput('');
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1>Chat IA</h1>
          <p>Seu assistente para dúvidas de programação.</p>
        </div>
        <span className={styles.pill}>Modo demonstração</span>
      </header>

      <div className={styles.chat}>
        <div className={styles.messages} aria-live="polite">
          {messages.length === 0 ? (
            <div className={styles.empty}>
              <span>
                <Bot size={32} />
              </span>
              <h2>Como posso ajudar?</h2>
              <p>Envie uma pergunta sobre código, arquitetura ou desenvolvimento.</p>
            </div>
          ) : (
            messages.map((m, i) => (
              <div
                key={i}
                className={`${styles.message} ${m.role === 'user' ? styles.user : ''}`}
              >
                <span className={styles.avatar}>
                  {m.role === 'user' ? <UserRound size={18} /> : <Bot size={18} />}
                </span>
                <p>{m.content}</p>
              </div>
            ))
          )}
        </div>

        <form className={styles.composer} onSubmit={send}>
          <input
            aria-label="Sua mensagem"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pergunte algo sobre programação..."
          />
          <button
            aria-label="Enviar mensagem"
            type="submit"
            disabled={!input.trim()}
          >
            <Send size={19} />
          </button>
        </form>
      </div>

      <p className={styles.disclaimer}>
        <Info size={15} /> As respostas são demonstrativas até a integração com o Ollama.
      </p>
    </div>
  );
}