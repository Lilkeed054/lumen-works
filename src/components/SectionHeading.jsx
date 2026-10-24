export default function SectionHeading({ eyebrow, title, text, center = false, children }) {
    return (
      <div className={`section-head ${center ? 'section-head--center' : ''}`}>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="h2">{title}</h2>
        {text && <p className="lead">{text}</p>}
        {children}
      </div>
    )
  }