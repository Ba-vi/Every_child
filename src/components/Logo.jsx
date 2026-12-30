import { HeartHandshake } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Logo({ light = false }) {
  return (
    <Link to="/" className={`brand-lockup ${light ? 'brand-light' : ''}`} aria-label="Every Child home">
      <span className="brand-symbol"><HeartHandshake size={25} strokeWidth={2.1} /></span>
      <span className="brand-words">
        <strong>EVERY CHILD</strong>
        <small>UGANDA · EVERY CHILD MATTERS</small>
      </span>
    </Link>
  )
}