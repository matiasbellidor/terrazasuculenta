// Copia un texto. `navigator.clipboard` pide https y no está en todos los navegadores internos, como
// el de Instagram: ahí queda la forma clásica, con un campo dentro de la ventana abierta.
export async function copiar(texto, ventana) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    const enfocado = document.activeElement;
    const campo = document.createElement("textarea");
    campo.value = texto;
    campo.readOnly = true;
    campo.style.cssText = "position:fixed;top:0;opacity:0;font-size:16px";
    ventana.append(campo);
    campo.select();
    campo.setSelectionRange(0, texto.length);
    const copiado = document.execCommand("copy");
    campo.remove();
    enfocado?.focus({ preventScroll: true });
    return copiado;
  }
}
