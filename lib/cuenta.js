// La cuenta que recibe las transferencias. Un número mal copiado traba el pago o manda la plata a otro
// lado: si algo no cierra, la publicación se corta acá y el sitio anterior sigue en línea.
import { CUENTA_BANCARIA } from "@/lib/datos";

const { titular, alias, cbu, link } = CUENTA_BANCARIA;

// Un CBU o un CVU son 22 números en dos bloques; el último de cada bloque controla a los demás.
function cierra(bloque, pesos) {
  const numeros = [...bloque].map(Number);
  const control = numeros.pop();
  const suma = numeros.reduce((total, numero, i) => total + numero * pesos[i % 4], 0);
  return (10 - (suma % 10)) % 10 === control;
}

const cbuCorrecto =
  /^\d{22}$/.test(cbu) &&
  cierra(cbu.slice(0, 8), [7, 1, 3, 9]) &&
  cierra(cbu.slice(8), [3, 9, 7, 1]);

if (cbu && !cbuCorrecto) {
  throw new Error("El CBU o CVU de lib/datos.js está mal copiado: revisá los 22 números.");
}
if (alias && !/^[A-Za-z0-9.-]{6,20}$/.test(alias)) {
  throw new Error("El alias de lib/datos.js no es válido: lleva de 6 a 20 letras, números, puntos o guiones.");
}
if ((alias || cbu) && !titular) {
  throw new Error("Falta el titular de la cuenta en lib/datos.js.");
}

// El botón y el QR llevan a este link: uno que no sea de Mercado Pago no se publica.
if (link && !/^https:\/\/(mpago\.la|mpago\.li|(link|www)\.mercadopago\.com\.ar)\/\S+$/.test(link)) {
  throw new Error("El link de lib/datos.js no es de Mercado Pago: empieza con https://mpago.la/ o parecido.");
}

// null si no hay cuenta cargada: el pago se coordina por WhatsApp.
export const cuenta = alias || cbu ? CUENTA_BANCARIA : null;
