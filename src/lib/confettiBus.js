// Barramento simples: qualquer componente dispara confetes sem conhecer o canvas.
let handler = null

export function registerConfetti(fn) {
  handler = fn
  return () => {
    if (handler === fn) handler = null
  }
}

/** Explosão de confetes a partir de um ponto da tela (coordenadas de viewport). */
export function burstConfetti(x, y, count = 42) {
  handler?.({ type: 'burst', x, y, count })
}

/** Chuva suave de confetes enquanto `on` for verdadeiro. */
export function rainConfetti(on) {
  handler?.({ type: 'rain', on })
}
