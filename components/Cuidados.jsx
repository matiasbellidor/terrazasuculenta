import Emoji from "@/components/Emoji";

// Los cuatro cuidados de una planta, con su nombre visible: ventana de detalle y ficha.
export default function Cuidados({ info, t }) {
  const datos = [
    ["☀️", t.luz, info.luz],
    ["💧", t.riego, info.riego],
    ["🌱", t.dificultad, info.dificultad],
    ["🪴", t.crecimiento, info.crecimiento],
  ];

  return (
    <dl className="cuidados">
      {datos.map(([emoji, titulo, texto]) => (
        <div key={titulo}>
          <dt>
            <Emoji>{emoji}</Emoji> {titulo}
          </dt>
          <dd>{texto}</dd>
        </div>
      ))}
    </dl>
  );
}
