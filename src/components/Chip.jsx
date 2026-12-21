import { FLAVOURS } from '../data/flavours.js'

export default function Chip({ name }) {
  const f = FLAVOURS[name] || { bg: '#FFFEF8', fg: '#2B1709', line: '#2B1709' }
  return (
    <li className="chip" style={{ '--chip-bg': f.bg, '--chip-fg': f.fg, '--chip-line': f.line || f.bg }}>
      {name}
    </li>
  )
}
