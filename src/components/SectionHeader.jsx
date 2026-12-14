// Shared heading block used at the top of every section.
const SectionHeader = ({ eyebrow, title, accent, children }) => (
  <header className="mb-12 md:mb-14">
    <p className="eyebrow">{eyebrow}</p>
    <h2 className="section-title">
      {title} {accent && <span className="text-blue-500">{accent}</span>}
    </h2>
    {children && <p className="section-lead">{children}</p>}
  </header>
)

export default SectionHeader
