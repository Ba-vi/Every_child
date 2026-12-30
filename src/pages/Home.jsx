import { Link } from 'react-router-dom'
import { ArrowRight, HeartHandshake, ShieldCheck, BookOpen, HeartPulse, House, Handshake, FileText, Users, Sparkles } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { programmes, storyCards, organisation } from '../data/content'

const icons = [House, BookOpen, HeartPulse, ShieldCheck]

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-shade"></div>
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light"><span className="eyebrow-dot"></span> CARE THAT OPENS DOORS</span>
            <h1>Every child deserves a <em>brighter tomorrow.</em></h1>
            <p>Every child deserves to feel safe, to be cared for, to learn and to dream. At Every Child, we are working towards a future where vulnerable children can thrive.</p>
            <div className="d-flex flex-wrap gap-3 mt-4">
              <Link to="/donate" className="btn btn-gold btn-lg">Give a child a chance <ArrowRight size={18}/></Link>
              <Link to="/about" className="btn btn-glass btn-lg">Discover our story</Link>
            </div>
            <div className="hero-note"><span className="note-line"></span> Rooted in Wakiso, Uganda</div>
          </div>
        </div>
        <div className="hero-bottom container">
          <span>PROTECTION · CARE · OPPORTUNITY</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="intro-section section-space">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="photo-frame intro-photo">
                <img src="/images/african-children-care.jpg" alt="African children playing together" />
                <div className="photo-caption"><HeartHandshake size={20}/><span>Care begins with seeing every child’s worth.</span></div>
              </div>
            </div>
            <div className="col-lg-6">
              <SectionHeading eyebrow="WHY EVERY CHILD EXISTS" title={<>A childhood should be shaped by <span>possibility,</span> not hardship.</>} text="Some children face circumstances no child should have to navigate alone. Every Child exists to offer care, protection and practical support — while helping each child build confidence in what comes next." />
              <p className="body-copy">We believe support should go beyond meeting immediate needs. It should create a foundation for safety, learning, wellbeing and belonging.</p>
              <Link to="/about" className="text-link">Learn about Every Child <ArrowRight size={17}/></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="programmes-section section-space">
        <div className="container">
          <div className="row align-items-end mb-4">
            <div className="col-lg-8"><SectionHeading eyebrow="WHAT CARE CAN MAKE POSSIBLE" title={<>A stronger foundation for <span>every future.</span></>} text="Our work is centred on the needs, safety and potential of the children in our care." /></div>
            <div className="col-lg-4 text-lg-end mb-3"><Link to="/our-work" className="text-link">Explore our work <ArrowRight size={17}/></Link></div>
          </div>
          <div className="row g-3">
            {programmes.map((item, i) => {
              const Icon = icons[i]
              return <div className="col-md-6 col-lg-3" key={item.number}><article className="programme-card h-100"><div className="programme-top"><span>{item.number}</span><Icon size={25}/></div><h3>{item.title}</h3><p>{item.text}</p><Link to="/our-work" aria-label={`Learn about ${item.title}`} className="card-arrow"><ArrowRight size={19}/></Link></article></div>
            })}
          </div>
        </div>
      </section>

      <section className="story-feature section-space">
        <div className="container">
          <div className="row g-0 story-feature-card">
            <div className="col-lg-6 story-feature-image"><img src="/images/african-children-learning.jpg" alt="African school boy smiling" /></div>
            <div className="col-lg-6 story-feature-copy">
              <span className="eyebrow">THE HEART OF OUR WORK</span>
              <h2>Behind every need is a child with a whole future ahead.</h2>
              <p>We want every child to be known for more than the challenges they have faced. Their hopes, talents and possibilities matter. Our responsibility is to help create the conditions in which those possibilities can grow.</p>
              <Link to="/stories" className="text-link">Explore stories of hope <ArrowRight size={17}/></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-section section-space">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5"><SectionHeading eyebrow="OPENNESS BUILDS TRUST" title={<>Good intentions deserve <span>accountability.</span></>} text="Supporters and partners should be able to understand the work, the needs and the difference their support makes."/><p className="body-copy">Every Child is building a clear picture of its programmes, priorities and resource needs so that supporters can make informed decisions.</p><Link to="/impact" className="text-link">See our impact approach <ArrowRight size={17}/></Link></div>
            <div className="col-lg-7">
              <div className="trust-grid">
                <div className="trust-card"><ShieldCheck/><h3>Child-centred</h3><p>Safety, dignity and each child’s best interests come first.</p></div>
                <div className="trust-card"><FileText/><h3>Transparent</h3><p>Clear priorities, responsible stewardship and honest reporting.</p></div>
                <div className="trust-card"><Users/><h3>Community-led</h3><p>Working with people and partners who share a commitment to children.</p></div>
                <div className="trust-card"><Sparkles/><h3>Future-focused</h3><p>Building opportunities that support long-term wellbeing.</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="invest-section">
        <div className="container">
          <div className="invest-panel">
            <div><span className="eyebrow eyebrow-light">GROW THE POSSIBILITY</span><h2>Help Every Child reach further.</h2><p>We are seeking compassionate donors, responsible investors and committed partners to help strengthen care, improve facilities and extend support to more children.</p></div>
            <div className="invest-actions"><Link to="/donate" className="btn btn-gold">Make a donation <ArrowRight size={17}/></Link><Link to="/partners" className="btn btn-outline-light">Explore partnership</Link></div>
          </div>
        </div>
      </section>
      <section className="section-space stories-preview">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end flex-wrap gap-3 mb-4"><SectionHeading eyebrow="STORIES WITH DIGNITY" title={<>Every story deserves to be <span>handled with care.</span></>}/><Link to="/stories" className="text-link mb-3">View story approach <ArrowRight size={17}/></Link></div>
          <div className="row g-4">{storyCards.slice(0,2).map(story => <div className="col-md-6" key={story.title}><article className="story-card"><img src={story.image} alt="" /><div className="story-card-body"><span className="eyebrow">{story.category} · {story.label}</span><h3>{story.title}</h3><p>{story.text}</p></div></article></div>)}</div>
        </div>
      </section>
    </>
  )
}