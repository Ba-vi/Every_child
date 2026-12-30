export default function PageHero({ eyebrow, title, text, image }) {
  return (
    <section className="page-hero" style={image ? { backgroundImage: `linear-gradient(90deg, rgba(15,55,100,.88), rgba(15,55,100,.55)), url(${image})` } : {}}>
      <div className="container page-hero-inner">
        <span className="eyebrow eyebrow-light">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  )
}