import { LuArrowUp } from 'react-icons/lu'
import { Wordmark } from './Shared'

export default function Footer() {
  return (
    <footer className="container footer">
      <Wordmark />
      <small>© {new Date().getFullYear()} Santhosh Bojanapally</small>
      <a href="#Home" className="text-link">
        Back to top <LuArrowUp />
      </a>
    </footer>
  )
}
