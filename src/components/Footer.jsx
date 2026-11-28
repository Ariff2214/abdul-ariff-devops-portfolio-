import { profile } from '../data/profile'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container-shell footer__inner">
        <div>
          <p className="footer__identity">{profile.name}</p>
          <p className="mono-label">{profile.role}</p>
        </div>

        <ul className="footer__links">
          <li><a className="footer__link" href="#home">Home</a></li>
          <li>
            <a
              className="footer__link"
              href={profile.resumePath}
              download={profile.resumeFileName}
            >
              Resume
            </a>
          </li>
          <li>
            <a className="footer__link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <span className="visually-hidden">(opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a className="footer__link" href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub <span className="visually-hidden">(opens in a new tab)</span>
            </a>
          </li>
        </ul>

        <p className="mono-label">© {YEAR} {profile.name}</p>
      </div>
    </footer>
  )
}
