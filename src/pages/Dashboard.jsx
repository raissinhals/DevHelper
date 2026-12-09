import { ArrowUpRight, Bot, Code2, MessageSquareText, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import styles from './Dashboard.module.scss';

const features = [{ title: 'Chat com IA', desc: 'Tire dúvidas e explore soluções para problemas de programação.', Icon: MessageSquareText, page: 'chat' }, { title: 'Análise de código', desc: 'Prepare código para receber revisão, sugestões e explicações.', Icon: Code2, page: 'analyzer' }, { title: 'Histórico', desc: 'Consulte suas análises salvas neste navegador.', Icon: ShieldCheck, page: 'history' }];

export default function Dashboard({ navigate }) {
  return <div className={styles.page}>
    <div className={styles.eyebrow}><Sparkles size={15} /> SEU AMBIENTE DE DESENVOLVIMENTO</div>
    <h1>Desenvolva melhor com o <span>DevHelper.</span></h1><p className={styles.subtitle}>Seu copiloto para revisar código, explorar ideias e aprender com inteligência artificial.</p>
    <section className={styles.hero}><div><div className={styles.tag}><Bot size={15} /> IA GENERATIVA</div><h2>Seu código merece<br />uma segunda opinião.</h2><p>Uma plataforma de apoio ao desenvolvimento, preparada para executar modelos locais com Ollama.</p><button onClick={() => navigate('analyzer')}>Começar análise <ArrowUpRight size={18} /></button></div><div className={styles.heroGraphic}><Code2 size={100} strokeWidth={1} /></div></section>
    <div className={styles.sectionTitle}><h2>Ferramentas</h2><span>Explore o workspace</span></div>
    <div className={styles.cards}>{features.map(({ title, desc, Icon, page }) => <button className={styles.card} key={page} onClick={() => navigate(page)}><span className={styles.cardIcon}><Icon size={22} /></span><ArrowUpRight size={18} className={styles.arrow} /><h3>{title}</h3><p>{desc}</p></button>)}</div>
    <div className={styles.note}><Zap size={20} /><p><strong>Próximo passo:</strong> conectar a API .NET ao serviço Python e ao Ollama para habilitar respostas reais de IA.</p></div>
  </div>
}
