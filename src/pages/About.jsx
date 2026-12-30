import { Heart, Eye, Compass, ShieldCheck, Users, HandHeart, BookOpen, Utensils, House, Droplets, Shirt } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'

export default function About() {
  return <>
    <PageHero eyebrow="GET TO KNOW EVERY CHILD" title="A commitment to care. A belief in every child." text="Learn about the purpose, principles and people behind Every Child in Wakiso, Uganda." image="/images/african-children-care.jpg"/>
    <section className="section-space"><div className="container"><div className="row g-5 align-items-center"><div className="col-lg-6"><SectionHeading eyebrow="OUR STORY" title={<>Every child deserves to grow with <span>safety and hope.</span></>} text="Helping every child grow with safety and hope."/><p className="body-copy">Every Child Uganda is a children&apos;s foundation dedicated to caring for vulnerable, less privileged and marginalized children, and to supporting the communities they come from.</p><p className="body-copy">We believe no child should be abandoned, go hungry, miss school, or sleep without a safe place to call home. That is why we stand with children facing hardship, and with families and communities struggling to meet their most basic needs.</p><p className="body-copy">Our work is rooted in love, dignity and consistent care. We do not just give help for a day, we walk with children as they grow, learn and discover their potential.</p></div><div className="col-lg-6"><div className="photo-frame"><img src="/images/african-children-care.jpg" alt="Children supported by Every Child Uganda" /></div></div></div></div></section>

    <section className="soft-section section-space"><div className="container"><SectionHeading centered eyebrow="WHAT WE DO" title="Practical support for children and families" text="Our programmes address the basic needs that make it possible for children to grow, learn and thrive."/><div className="row g-4 mt-2">
      <div className="col-md-6 col-lg-4"><div className="value-card"><BookOpen/><h3>Education Support</h3><p>We help children access and stay in school through school fees support, scholastic materials, and mentorship.</p></div></div>
      <div className="col-md-6 col-lg-4"><div className="value-card"><Utensils/><h3>Food for the Hungry</h3><p>We provide food relief to children and vulnerable families facing hunger.</p></div></div>
      <div className="col-md-6 col-lg-4"><div className="value-card"><House/><h3>Shelter and Care</h3><p>We provide safe shelter and loving care, especially for abandoned and homeless children.</p></div></div>
      <div className="col-md-6 col-lg-4"><div className="value-card"><Shirt/><h3>Clothing</h3><p>We provide clothing to restore dignity and comfort to children in need.</p></div></div>
      <div className="col-md-6 col-lg-4"><div className="value-card"><Droplets/><h3>Clean Water for Communities</h3><p>We support communities to access clean and safe water for health and daily life.</p></div></div>
    </div></div></section>

    <section className="section-space"><div className="container"><div className="row g-4">
      <div className="col-md-6"><div className="purpose-card"><Compass/><h3>Our Mission</h3><p>To protect, care for and empower vulnerable children and marginalized communities by providing education, food, shelter, clothing and clean water, so every child can live with dignity and hope.</p></div></div>
      <div className="col-md-6"><div className="purpose-card"><Eye/><h3>Our Vision</h3><p>A Uganda where every child is safe, cared for, educated and given a fair chance to build a brighter tomorrow.</p></div></div>
    </div></div></section>

    <section className="soft-section section-space"><div className="container"><SectionHeading centered eyebrow="OUR VALUES" title="What guides the way we serve" text="Every decision begins with what is best for the child."/><div className="row g-4 mt-2">
      <div className="col-md-6 col-lg-3"><div className="value-card"><Heart/><h3>Love and Compassion</h3><p>Every child matters.</p></div></div>
      <div className="col-md-6 col-lg-3"><div className="value-card"><HandHeart/><h3>Dignity</h3><p>We serve without discrimination.</p></div></div>
      <div className="col-md-6 col-lg-3"><div className="value-card"><ShieldCheck/><h3>Integrity</h3><p>We are accountable to children, communities and partners.</p></div></div>
      <div className="col-md-6 col-lg-3"><div className="value-card"><Users/><h3>Hope</h3><p>We believe every life can be transformed.</p></div></div>
    </div></div></section>

    <section className="section-space"><div className="container"><SectionHeading eyebrow="OUR LEADERSHIP" title="People with a heart for children and community" text="Every Child Uganda is led by people committed to ensuring that no child is forgotten."/><div className="row g-4 mt-4">
      <div className="col-md-6"><div className="leader-card"><span>FOUNDER</span><h3>Kawere Silus</h3></div></div>
      <div className="col-md-6"><div className="leader-card"><span>MANAGER</span><h3>Bakuweera Violah</h3></div></div>
    </div><p className="body-copy mt-4">Together with our team, volunteers and partners, they are committed to ensuring that no child is forgotten.</p><blockquote className="about-quote">Every child deserves to feel safe, to be cared for, to learn and to dream.</blockquote></div></section>
  </>
}