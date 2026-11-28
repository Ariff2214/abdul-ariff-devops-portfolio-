import {
  Braces,
  Database,
  Gauge,
  GitFork,
  Globe,
  Layers,
  LockKeyhole,
  Network,
  Route,
  Terminal,
  Workflow,
} from 'lucide-react'

/**
 * Authentic brand marks are local Devicon SVGs (MIT), not runtime CDN calls.
 * Generic concepts use Lucide icons so no technology is misrepresented.
 */
const logoBySkill = {
  'AWS (EC2, S3, IAM, VPC)': ['aws'],
  Terraform: ['terraform'],
  Git: ['git'],
  GitHub: ['github'],
  'GitHub Actions': ['github-actions'],
  Jenkins: ['jenkins'],
  'Argo CD': ['argocd'],
  Docker: ['docker'],
  Kubernetes: ['kubernetes'],
  Prometheus: ['prometheus'],
  Grafana: ['grafana'],
  Python: ['python'],
  Java: ['java'],
  JavaScript: ['javascript'],
  Bash: ['bash'],
  MySQL: ['mysql'],
  PostgreSQL: ['postgresql'],
  'Node.js': ['nodejs'],
  'HTML/CSS': ['html5', 'css3'],
  Linux: ['linux'],
  Ubuntu: ['ubuntu'],
  Windows: ['windows'],
  'VS Code': ['vscode'],
  Postman: ['postman'],
}

const iconBySkill = {
  'CI/CD Pipelines': Workflow,
  HPA: Gauge,
  Ingress: Route,
  'Load Balancing': GitFork,
  'Loki/ELK': Layers,
  'TCP/IP': Network,
  DNS: Globe,
  'HTTP/HTTPS': LockKeyhole,
  SSH: Terminal,
  SQL: Database,
  'REST APIs': Braces,
}

export default function SkillGlyph({ name }) {
  const logos = logoBySkill[name]

  if (logos) {
    const isPair = logos.length > 1
    return (
      <span
        className={`arsenal-tech__glyph${isPair ? ' arsenal-tech__glyph--pair' : ''}`}
        aria-hidden="true"
      >
        {logos.map((logo) => (
          <img
            key={logo}
            src={`${import.meta.env.BASE_URL}icons/skills/${logo}.svg`}
            alt=""
            width="28"
            height="28"
            loading="lazy"
            decoding="async"
          />
        ))}
      </span>
    )
  }

  const Icon = iconBySkill[name] ?? Braces
  return (
    <span className="arsenal-tech__glyph" aria-hidden="true">
      <Icon />
    </span>
  )
}
