import { FiGithub, FiLinkedin } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center justify-center gap-3 w-full text-center">
          <div className="flex items-center justify-center gap-4">
            <a
              href="https://github.com/RohanShill"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/30 hover:text-warm-400 transition-colors duration-300"
            >
              <FiGithub size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/rohanshill/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/30 hover:text-warm-400 transition-colors duration-300"
            >
              <FiLinkedin size={18} />
            </a>
          </div>
          <span className="text-white/15 text-sm">
            © {new Date().getFullYear()} Rohan Shill
          </span>
        </div>
      </div>
    </footer>
  )
}
