// The roadmap. Ordered easiest -> hardest. Rounds: languages ship in pairs,
// the hardest ones ship alone.

export type Track = 'browser' | 'app';
export type Status = 'live' | 'next' | 'planned';

export interface Tier {
  n: number;
  name: string;
  emoji: string;
  blurb: string;
}

export const TIERS: Tier[] = [
  { n: 1, name: 'Chispa', emoji: '✨', blurb: 'Ves el resultado al momento. Cero miedo.' },
  { n: 2, name: 'Mecha', emoji: '🔥', blurb: 'Ya es programar de verdad, pero con red.' },
  { n: 3, name: 'Petardo', emoji: '💥', blurb: 'Pocas reglas nuevas, mucho poder.' },
  { n: 4, name: 'Traca', emoji: '🎆', blurb: 'Más reglas, más tipos, más cuidado.' },
  { n: 5, name: 'Dinamita', emoji: '🧨', blurb: 'Lenguajes serios con su propio mundo.' },
  { n: 6, name: 'Volcán', emoji: '🌋', blurb: 'Cerca de la máquina. Te deja romper mucho.' },
  { n: 7, name: 'Supernova', emoji: '🌟', blurb: 'Enorme y potente. Paciencia.' },
  { n: 8, name: 'Jefe final', emoji: '👹', blurb: 'El compilador te vigila. Si pasas, pasas todo.' },
];

export interface Lang {
  id: string;
  name: string;
  short: string; // 1-3 chars for the node badge
  track: Track;
  tier: number;
  round: number; // 0 = live now
  status: Status;
  url?: string;
  runs: string; // how the code runs
  build: string; // what you make in its final project
  why: string; // what it's for, one line
  note?: string; // honest caveat
}

export const LANGS: Lang[] = [
  {
    id: 'htmlcss', name: 'HTML y CSS', short: '</>', track: 'browser', tier: 1, round: 0, status: 'live', url: 'https://kodeboom-htmlcss.pages.dev/',
    runs: 'En tu navegador, en una caja aislada.', build: 'Tu tarjeta de jugador.', why: 'La piel y los huesos de cualquier web.',
  },
  {
    id: 'js', name: 'JavaScript', short: 'JS', track: 'browser', tier: 2, round: 0, status: 'live', url: 'https://kodeboom-js.pages.dev/',
    runs: 'En tu navegador, aislado en un Web Worker. Sin instalar nada.', build: 'Boom Clicker, un mini juego.', why: 'El lenguaje de la web. Botones, juegos, apps.',
  },
  {
    id: 'python', name: 'Python', short: 'Py', track: 'browser', tier: 2, round: 0, status: 'live', url: 'https://kodeboom-py.pages.dev/',
    runs: 'En tu navegador con Pyodide (Python hecho WebAssembly).', build: 'Un bot de texto con memoria.', why: 'Scripts, datos, IA y ciberseguridad.',
    note: 'La primera vez descarga unos 10 MB. Después va de caché.',
  },
  {
    id: 'sql', name: 'SQL', short: 'SQL', track: 'browser', tier: 3, round: 0, status: 'live', url: 'https://kodeboom-sql.pages.dev/',
    runs: 'En tu navegador con SQLite hecho WebAssembly.', build: 'La base de datos de una tienda.', why: 'Preguntarle cosas a los datos.',
  },
  {
    id: 'lua', name: 'Lua', short: 'Lua', track: 'browser', tier: 3, round: 0, status: 'live', url: 'https://kodeboom-lua.pages.dev/',
    runs: 'En tu navegador: Lua 5.3 de verdad, en JavaScript puro.', build: 'Un mod sencillo para un juego.', why: 'Mods de juegos: Roblox, WoW, Neovim.',
  },
  {
    id: 'ts', name: 'TypeScript', short: 'TS', track: 'browser', tier: 4, round: 0, status: 'live', url: 'https://kodeboom-ts.pages.dev/',
    runs: 'En tu navegador, con el compilador de TypeScript de verdad.', build: 'Un inventario tipado, sin bugs de tipos.', why: 'JavaScript con cinturón de seguridad.',
  },
  {
    id: 'php', name: 'PHP', short: 'PHP', track: 'browser', tier: 4, round: 0, status: 'live', url: 'https://kodeboom-php.pages.dev/',
    runs: 'En tu navegador: PHP 8.4 de verdad, hecho WebAssembly.', build: 'Un inventario con clases, tipos y match.', why: 'Media web funciona con PHP, WordPress incluido.',
    note: 'La primera vez descarga bastante. Después va de caché.',
  },
  {
    id: 'git', name: 'Terminal y Git', short: '>_', track: 'browser', tier: 3, round: 0, status: 'live', url: 'https://kodeboom-git.pages.dev/',
    runs: 'En tu navegador: una terminal y Git de verdad, sin instalar nada.', build: 'Tu primer repo en GitHub.', why: 'Lo usa cualquier programador, todos los días.',
  },
  {
    id: 'go', name: 'Go', short: 'Go', track: 'browser', tier: 5, round: 0, status: 'live', url: 'https://kodeboom-go.pages.dev/',
    runs: 'En tu navegador, con los errores del compilador de Go de verdad.', build: 'La tienda del héroe: structs, slices y errores.', why: 'Servidores rápidos y herramientas de la nube.',
    note: 'La primera vez descarga bastante. Después va de caché.',
  },
  {
    id: 'java', name: 'Java', short: 'Jv', track: 'browser', tier: 5, round: 0, status: 'live', url: 'https://kodeboom-java.pages.dev/',
    runs: 'En tu navegador, con javac de verdad avisando de cada error.', build: 'La tienda del héroe: clases, listas y excepciones.', why: 'Empresas, Android y Minecraft.',
    note: 'La primera vez descarga bastante. Después va de caché.',
  },
  {
    id: 'csharp', name: 'C#', short: 'C#', track: 'browser', tier: 5, round: 0, status: 'live', url: 'https://kodeboom-csharp.pages.dev/',
    runs: 'En tu navegador, con el compilador de .NET (Roslyn) de verdad.', build: 'La tienda del héroe: clases, listas y excepciones.', why: 'Videojuegos con Unity y apps de Windows.',
    note: 'La primera vez descarga bastante (unos 26 MB). Después va de caché.',
  },
  {
    id: 'kotlin', name: 'Kotlin', short: 'Kt', track: 'browser', tier: 5, round: 0, status: 'live', url: 'https://kodeboom-kotlin.pages.dev/',
    runs: 'En tu navegador. Compila el servidor oficial de Kotlin (JetBrains).', build: 'La tienda del héroe: data class, listas y nulls.', why: 'Apps de Android modernas.',
    note: 'Tu código se envía a kotlinlang.org para compilarlo. Solo el código.',
  },
  {
    id: 'arduino', name: 'Arduino', short: 'Ard', track: 'browser', tier: 5, round: 0, status: 'live', url: 'https://kodeboom-arduino.pages.dev/',
    runs: 'En tu navegador, con una placa Uno simulada. Sin comprar nada.', build: 'Un semáforo y un SOS en Morse con LEDs.', why: 'Electrónica: luces, sensores, robots.',
    note: 'Tu sketch se compila en Wokwi (hexi.wokwi.com). Solo el código.',
  },
  {
    id: 'c', name: 'C', short: 'C', track: 'browser', tier: 6, round: 0, status: 'live', url: 'https://kodeboom-c.pages.dev/',
    runs: 'En tu navegador. Compila GCC de verdad en Compiler Explorer.', build: 'La tienda del héroe con structs, punteros y malloc.', why: 'Entender cómo funciona la máquina por dentro.',
    note: 'Tu código se envía a godbolt.org para compilarlo y ejecutarlo. Solo el código.',
  },
  {
    id: 'cpp', name: 'C++', short: 'C++', track: 'browser', tier: 7, round: 0, status: 'live', url: 'https://kodeboom-cpp.pages.dev/',
    runs: 'En tu navegador. Compila g++ de verdad en Compiler Explorer.', build: 'La tienda del héroe con clases, vectores y excepciones.', why: 'Motores de juegos y programas que vuelan.',
    note: 'Tu código se envía a godbolt.org para compilarlo y ejecutarlo. Solo el código.',
  },
  {
    id: 'rust', name: 'Rust', short: 'Rs', track: 'browser', tier: 8, round: 0, status: 'live', url: 'https://kodeboom-rust.pages.dev/',
    runs: 'En tu navegador. Compila rustc de verdad en Compiler Explorer.', build: 'Un inventario con structs, lifetimes e iteradores.', why: 'Velocidad de C++ sin sus agujeros de memoria.',
    note: 'Tu código se envía a godbolt.org para compilarlo y ejecutarlo. Solo el código.',
  },
];

export interface Filters {
  track: 'all' | Track;
  tiers: Set<number>; // empty = all
  onlyLive: boolean;
}

export function visible(l: Lang, f: Filters): boolean {
  if (f.track !== 'all' && l.track !== f.track) return false;
  if (f.tiers.size > 0 && !f.tiers.has(l.tier)) return false;
  if (f.onlyLive && l.status !== 'live') return false;
  return true;
}

export function statusLabel(l: Lang): string {
  if (l.status === 'live') return 'Disponible';
  if (l.status === 'next') return 'Lo siguiente';
  return `Ronda ${l.round}`;
}
