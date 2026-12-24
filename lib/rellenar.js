// Completa los huecos de un texto: rellenar("Sumar {nombre}", { nombre: "Cebrita" }).
// Los textos van con huecos y no con funciones para poder pasarlos como prop a los componentes de cliente.
export const rellenar = (texto, datos) =>
  texto.replace(/\{(\w+)\}/g, (hueco, clave) => datos[clave] ?? hueco);
