import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Emagrecimento sem culpa", detail: "Querer emagrecer não é o problema: dá para acolher e orientar ao mesmo tempo, sem regras impossíveis.", Icon: LeafIcon },
  { title: "Pazes com a comida", detail: "Menos culpa e menos regras alimentares: comer não é — e nunca foi — só sobre nutrientes.", Icon: MotionIcon },
  { title: "Rotina real", detail: "Estratégias que cabem no seu dia a dia — inclusive o doce depois do almoço, sem terrorismo nutricional.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Comida, corpo<br />e <em>vida real.</em></h2>
          <p className={styles.note} data-reveal>Você não precisa de mais regras alimentares. Precisa de menos culpa — e de uma relação mais leve com a comida.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como agendar <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
