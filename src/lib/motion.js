// Um único ease suave compartilhado por toda revelação, para que as peças pareçam uma
// sequência só — a mesma lógica do componente de referência.
export const EASE = [0.16, 1, 0.3, 1]

// Timings do splash de entrada: quando o contorno aparece, quando a tinta "inunda" as
// letras e quando a página de tinta abre para revelar o hero.
export const SPLASH = {
  drawAt: 0.1,
  drawDuration: 0.5,
  floodAt: 0.55,
  floodDuration: 0.6,
  openAt: 1.3,
  openDuration: 0.85,
  fontTimeout: 1.1
}

// Atraso de cada parte do hero depois que o splash abre, e o espaçamento entre as
// letras do nome gigante subindo uma a uma.
export const REVEAL_DELAYS = { nav: 0, name: 0.1, portrait: 0.35, intro: 0.7, side: 0.95 }
export const LETTER_STAGGER = 0.045

// Quanto cada camada do hero se desloca ao mover o cursor (efeito de profundidade).
export const DEPTH = { portrait: 26, word: 10 }

// Quando os efeitos de cursor/paralaxe rodam: só com mouse/trackpad fino, e só na
// composição larga em que as camadas se alinham com precisão.
export const MEDIA = {
  finePointer: '(hover: hover) and (pointer: fine)',
  composition: '(min-width: 851px)'
}

export function reveal(reduceMotion, delay, duration = 1) {
  return reduceMotion ? { duration: 0 } : { delay, duration, ease: EASE }
}
