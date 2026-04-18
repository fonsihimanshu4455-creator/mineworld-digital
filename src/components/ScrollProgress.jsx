import { useScrollProgress } from '../hooks/useScroll.js'

export default function ScrollProgress() {
  const p = useScrollProgress()
  return <div className="scroll-progress" style={{ width: `${p}%` }} aria-hidden="true" />
}
