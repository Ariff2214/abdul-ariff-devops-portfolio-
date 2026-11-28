export default function SectionHeading({ id, title, support }) {
  return (
    <header className="section-heading">
      <h2 className="section-title" id={id}>{title}</h2>
      {support && <p className="section-heading__support">{support}</p>}
    </header>
  )
}
