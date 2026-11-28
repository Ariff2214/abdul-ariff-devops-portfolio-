function Pipeline() {
  const nodes = ['PUSH', 'BUILD', 'TEST', 'DEPLOY']
  return (
    <svg viewBox="0 0 420 180" role="presentation" focusable="false">
      <line className="pv-line" x1="42" y1="90" x2="378" y2="90" />
      {nodes.map((label, index) => {
        const x = 42 + index * 112
        return (
          <g key={label}>
            <rect className={index === 3 ? 'pv-node pv-node--accent' : 'pv-node'} x={x - 34} y="66" width="68" height="48" rx="2" />
            <text className="pv-label" x={x} y="96" textAnchor="middle">{label}</text>
          </g>
        )
      })}
      <text className="pv-caption" x="210" y="152" textAnchor="middle">GITHUB ACTIONS · CONTAINERIZED SERVICES</text>
    </svg>
  )
}

function Kubernetes() {
  return (
    <svg viewBox="0 0 420 180" role="presentation" focusable="false">
      <line className="pv-line" x1="210" y1="62" x2="210" y2="88" />
      <rect className="pv-node pv-node--accent" x="178" y="30" width="64" height="32" rx="2" />
      <text className="pv-label" x="210" y="51" textAnchor="middle">HPA</text>
      <line className="pv-line" x1="90" y1="88" x2="330" y2="88" />
      <line className="pv-line" x1="210" y1="88" x2="210" y2="108" />
      {[70, 178, 286].map((x) => (
        <g key={x}>
          <line className="pv-line" x1={x + 32} y1="88" x2={x + 32} y2="108" />
          <rect className="pv-node" x={x} y="108" width="64" height="42" rx="2" />
          <text className="pv-label" x={x + 32} y="134" textAnchor="middle">POD</text>
        </g>
      ))}
      <rect className="pv-node" x="20" y="56" width="70" height="32" rx="2" />
      <text className="pv-label" x="55" y="77" textAnchor="middle">INGRESS</text>
      <text className="pv-caption" x="210" y="168" textAnchor="middle">SERVICE DISCOVERY · LOAD BALANCING</text>
    </svg>
  )
}

function Terraform() {
  const blocks = ['NETWORK', 'COMPUTE', 'DATABASE', 'LOAD BALANCER']
  return (
    <svg viewBox="0 0 420 180" role="presentation" focusable="false">
      <rect className="pv-node pv-node--accent" x="158" y="22" width="104" height="34" rx="2" />
      <text className="pv-label" x="210" y="44" textAnchor="middle">Terraform</text>
      <line className="pv-line" x1="210" y1="56" x2="210" y2="82" />
      <line className="pv-line" x1="52" y1="82" x2="368" y2="82" />
      {blocks.map((label, index) => {
        const x = 12 + index * 102
        return (
          <g key={label}>
            <line className="pv-line" x1={x + 45} y1="82" x2={x + 45} y2="106" />
            <rect className="pv-node" x={x} y="106" width="90" height="44" rx="2" />
            <text className="pv-label pv-label--small" x={x + 45} y="132" textAnchor="middle">{label}</text>
          </g>
        )
      })}
      <text className="pv-caption" x="210" y="168" textAnchor="middle">REUSABLE MODULES · AWS VPC · EC2 · RDS · S3</text>
    </svg>
  )
}

const diagrams = {
  pipeline: Pipeline,
  kubernetes: Kubernetes,
  terraform: Terraform,
}

export default function ProjectVisual({ project }) {
  if (project.image) {
    return (
      <div className="project-visual">
        <img
          className="project-visual__image"
          src={project.image}
          alt={`${project.title} diagram`}
          loading="lazy"
          decoding="async"
        />
      </div>
    )
  }

  const Diagram = diagrams[project.visual] ?? Pipeline

  return (
    <div className="project-visual">
      <Diagram />
    </div>
  )
}
