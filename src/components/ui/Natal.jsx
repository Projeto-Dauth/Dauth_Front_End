// Decoração de Natal — aparece sozinha de 1º de dezembro a 6 de janeiro.
// Puramente visual: nada aqui recebe clique. Animações em index.css.
const hoje = new Date()
export const NATAL = hoje.getMonth() === 11 || (hoje.getMonth() === 0 && hoje.getDate() <= 6)

// Envolve o logo com o gorrinho; fora da época devolve o logo intacto
export function GorroNatal({ children }) {
  if (!NATAL) return children
  return (
    <span className="relative block shrink-0">
      {children}
      <svg
        viewBox="0 0 40 30"
        aria-hidden="true"
        className="absolute -top-[13px] -left-[11px] w-[34px] -rotate-[18deg] pointer-events-none"
      >
        <path d="M6 23C8 10 17 3 26 5c6 1.500 9 6 9.500 11-3-3-6-4-8.500-3 2 3 4 6 5 10Z" fill="#c0392b" />
        <path d="M26 5c6 1.500 9 6 9.500 11-3-3-6-4-8.500-3 0-3-.5-5.500-1-8Z" fill="#a02c20" />
        <rect x="3" y="21" width="32" height="7.500" rx="3.750" fill="#fff" stroke="#e6dcd5" strokeWidth=".8" />
        <circle cx="35.500" cy="17.500" r="3.800" fill="#fff" stroke="#e6dcd5" strokeWidth=".8" />
      </svg>
    </span>
  )
}

const CORES = ['#c0392b', '#d9a441', '#3f8f5b', '#d9a441']

// Cordão de luzinhas no topo do pai (que precisa ser posicionado). Cada lâmpada ocupa
// 33px e o que sobra é cortado: 8 cobrem a sidebar, telas largas pedem mais.
export function LuzesNatal({ lampadas = 8 }) {
  if (!NATAL) return null
  return (
    <div aria-hidden="true" className="absolute top-0 inset-x-0 h-[18px] overflow-hidden pointer-events-none">
      <svg width={lampadas * 33} height="18" className="max-w-none">
        <path d={`M0 1${' q16.5 12 33 0'.repeat(lampadas)}`} fill="none" stroke="#8d7b6f" strokeWidth="1" />
        {Array.from({ length: lampadas }, (_, i) => (
          <ellipse
            key={i}
            cx={16.5 + i * 33}
            cy="11"
            rx="2.6"
            ry="3.8"
            fill={CORES[i % CORES.length]}
            className="natal-luz"
            style={{ animationDelay: `${(i % 3) * -1.2}s` }}
          />
        ))}
      </svg>
    </div>
  )
}

const FLOCOS = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  size: 3 + (i % 4),
  duration: 11 + ((i * 5) % 9),
  delay: -((i * 7) % 20),
}))

// Neve preenchendo o pai (`relative`); a cor vem do text-* passado em className
export function NeveNatal({ className = '' }) {
  if (!NATAL) return null
  return (
    <div aria-hidden="true" className={`natal-neve absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {FLOCOS.map((f, i) => (
        <span
          key={i}
          className="natal-floco absolute top-0 h-full"
          style={{ left: f.left, animationDuration: `${f.duration}s`, animationDelay: `${f.delay}s` }}
        >
          <span className="block rounded-full bg-current" style={{ width: f.size, height: f.size }} />
        </span>
      ))}
    </div>
  )
}
