import Emoji from "@/components/Emoji";

export default function ComoComprar({ t }) {
  return (
    <section id="como-comprar" aria-labelledby="como-comprar-titulo" className="como-comprar">
      <div className="pagina">
        <h2 id="como-comprar-titulo" className="titulo">
          {t.comoComprar.titulo}
        </h2>
        <ol className="pasos">
          {t.comoComprar.pasos.map(({ emoji, titulo, texto }) => (
            <li key={titulo}>
              <span className="paso-emoji">
                <Emoji>{emoji}</Emoji>
              </span>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
