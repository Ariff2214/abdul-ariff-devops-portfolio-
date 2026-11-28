/**
 * Single source of truth for portfolio content.
 * Every fact below is taken from S. Abdul Ariff's resume. Project `image` and
 * `liveUrl` fields are deliberately null: set either to a real URL in this file
 * to enable a thumbnail or demo link without changing any component.
 */

export const profile = {
  name: 'S. Abdul Ariff',
  shortName: 'Abdul Ariff',
  initials: 'AA',
  role: 'Aspiring DevOps Engineer',
  headline: 'Aspiring DevOps Engineer | Cloud & Automation Enthusiast',
  // Cycled by the hero typewriter. Keep the original headline above unchanged.
  heroRoles: [
    'Aspiring DevOps Engineer',
    'Cloud & Automation Enthusiast',
    'Linux • AWS • Docker • K8s',
  ],
  location: 'Pudukottai, Tamil Nadu, India',
  phone: '6369869379',
  phoneHref: 'tel:+916369869379',
  email: 'abdulariff2214@gmail.com',
  emailHref: 'mailto:abdulariff2214@gmail.com',
  linkedin: 'https://linkedin.com/in/abdul-ariff',
  linkedinLabel: 'linkedin.com/in/abdul-ariff',
  github: 'https://github.com/Ariff2214',
  githubLabel: 'github.com/Ariff2214',
  resumePath: `${import.meta.env.BASE_URL}resume/S_Abdul_Ariff_Resume.docx`,
  resumeFileName: 'S_Abdul_Ariff_Resume.docx',
  imagePath: `${import.meta.env.BASE_URL}images/profile.png`,
  availability: 'Open to DevOps / Cloud internship & placement opportunities',
  summary:
    'Computer Science and Engineering student focused on DevOps and cloud engineering, with hands-on project work across Linux, AWS, Docker, Kubernetes, Terraform, Git, CI/CD, networking, and containerized application deployment. Building production-oriented projects around automated delivery, infrastructure as code, Kubernetes orchestration, observability, and GitOps. Seeking a DevOps/cloud engineering internship or placement opportunity.',
  heroIntro:
    'Computer Science and Engineering student focused on DevOps and cloud engineering, with hands-on project work across Linux, AWS, Docker, Kubernetes, Terraform, Git, CI/CD, networking, and containerized application deployment.',
}

export const sectionCopy = {
  about: 'Built on fundamentals, focused on production.',
  skills: 'Tools I use, grouped by the job they do.',
  projects: 'Three builds across delivery, orchestration, and infrastructure.',
  experience: 'Where I learned to ship and collaborate.',
  education: 'Formal training in computer science and engineering.',
  certifications: 'Continued learning, verified.',
  journey: 'Milestones from the resume, in order.',
  contact: 'Open to DevOps / Cloud internship and placement opportunities.',
}

export const navSections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const skillGroups = [
  {
    title: 'Cloud & IaC',
    items: ['AWS (EC2, S3, IAM, VPC)', 'Terraform'],
  },
  {
    title: 'DevOps & CI/CD',
    items: ['Git', 'GitHub', 'GitHub Actions', 'Jenkins', 'Argo CD', 'CI/CD Pipelines'],
  },
  {
    title: 'Containers',
    items: ['Docker', 'Kubernetes', 'HPA', 'Ingress', 'Load Balancing'],
  },
  {
    title: 'Monitoring & Networking',
    items: ['Prometheus', 'Grafana', 'Loki/ELK', 'TCP/IP', 'DNS', 'HTTP/HTTPS', 'SSH'],
  },
  {
    title: 'Programming & Tools',
    items: [
      'Python', 'Java', 'JavaScript', 'Bash', 'SQL', 'MySQL', 'PostgreSQL',
      'REST APIs', 'Node.js', 'HTML/CSS', 'Linux', 'Ubuntu', 'Windows', 'VS Code', 'Postman',
    ],
  },
]

export const projects = [
  {
    id: 'cicd-pipeline',
    index: '01',
    title: 'CI/CD Pipeline for a Multi-Service Application',
    category: 'Automation',
    visual: 'pipeline',
    description:
      'Designed a CI/CD workflow to automatically build and test containerized services on every push. Implemented staging-to-production promotion to model a complete deployment lifecycle.',
    tech: ['GitHub Actions', 'Docker', 'Git', 'CI/CD', 'Staging', 'Production'],
    link: profile.github,
    linkLabel: 'View on GitHub',
    liveUrl: null,
    image: null,
  },
  {
    id: 'k8s-autoscaling',
    index: '02',
    title: 'Kubernetes Cluster Deployment with Auto-Scaling',
    category: 'Orchestration',
    visual: 'kubernetes',
    description:
      'Deployed a multi-container application to Kubernetes with service discovery and production-style workloads. Configured Horizontal Pod Autoscaler to scale workloads based on resource demand.',
    tech: ['Kubernetes', 'Docker', 'AWS', 'HPA', 'Ingress', 'Load Balancing'],
    link: profile.github,
    linkLabel: 'View on GitHub',
    liveUrl: null,
    image: null,
  },
  {
    id: 'terraform-aws',
    index: '03',
    title: 'Infrastructure as Code — Full AWS Cloud Environment',
    category: 'Infrastructure',
    visual: 'terraform',
    description:
      'Provisioned a reproducible AWS environment using Terraform instead of manual console configuration. Structured infrastructure using reusable Terraform modules for networking, compute, database, and load balancing.',
    tech: ['Terraform', 'AWS VPC', 'EC2', 'RDS', 'Load Balancer', 'IAM', 'Security Groups', 'S3'],
    link: profile.github,
    linkLabel: 'View on GitHub',
    liveUrl: null,
    image: null,
  },
]

export const experience = [
  {
    role: 'Full Stack Development Intern',
    company: 'Alfido Tech',
    period: 'Dec 2024 – Jan 2025',
    location: 'Virtual',
    points: [
      'Developed and maintained responsive web pages using HTML, CSS, JavaScript for client-facing interfaces.',
      'Collaborated on user-friendly interfaces with focus on clean, accessible UI/UX design.',
    ],
    skills: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
  },
]

export const education = [
  {
    degree: 'B.Tech Computer Science Engineering',
    school: 'SRM Institute of Science and Technology, Tiruchirapalli',
    period: '2024–2028',
    detail: 'CGPA 9.1',
  },
  {
    degree: 'HSC (Class 12)',
    school: 'Amala Annai Matric Hr. Sec. School, Pudukottai',
    period: '2023–2024',
    detail: '',
  },
  {
    degree: 'SSLC (Class 10)',
    school: 'Amala Annai Matric Hr. Sec. School, Pudukottai',
    period: '2021–2022',
    detail: '',
  },
]

export const certifications = [
  {
    title: 'Getting Started With AI',
    issuer: 'IBM',
    location: 'Virtual',
    date: 'Mar 2026',
  },
  {
    title: 'Oracle Certified Foundation Associate',
    issuer: 'Oracle University',
    location: 'Virtual',
    date: 'Mar 2026',
  },
  {
    title: 'YUVA AI',
    issuer: 'TCS iON',
    location: 'Virtual',
    date: 'Dec 2025 – Mar 2026',
  },
]

export const journey = [
  {
    period: '2021 – 2022',
    title: 'SSLC',
    description: 'Amala Annai Matric Hr. Sec. School, Pudukottai',
  },
  {
    period: '2023 – 2024',
    title: 'HSC (Class 12)',
    description: 'Amala Annai Matric Hr. Sec. School, Pudukottai',
  },
  {
    period: '2024 – 2028',
    title: 'B.Tech, Computer Science Engineering',
    description: 'SRM Institute of Science and Technology, Tiruchirapalli · CGPA 9.1',
  },
  {
    period: 'Dec 2024 – Jan 2025',
    title: 'Full Stack Development Intern',
    description: 'Alfido Tech',
  },
  {
    period: '2025',
    title: 'DevOps project work',
    description: 'CI/CD automation, Kubernetes auto-scaling, and Terraform on AWS',
  },
  {
    period: 'Dec 2025 – Mar 2026',
    title: 'YUVA AI — TCS iON',
    description: 'AI training and certification',
  },
  {
    period: 'Mar 2026',
    title: 'IBM & Oracle certifications',
    description: 'Getting Started With AI (IBM) and Oracle Certified Foundation Associate',
  },
]
