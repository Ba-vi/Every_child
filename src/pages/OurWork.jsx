import { BookOpen, HeartPulse, House, ShieldCheck, Users, Utensils } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import { programmes } from '../data/content'

const detail = [
  { icon: House, title: 'A safe place to belong', body: 'A stable and supportive environment is foundational to a child’s wellbeing. Every Child’s work should describe the accommodation, daily care and support systems it actually provides.' },
  { icon: BookOpen, title: 'Learning and development', body: 'Education opens doors. Explain how children are supported to attend school, access learning materials, develop skills and explore their interests.' },
  { icon: HeartPulse, title: 'Health and emotional wellbeing', body: 'Children need appropriate healthcare, good nutrition and emotional support. Describe the real services, referral arrangements and care partnerships in place.' },
  { icon: ShieldCheck, title: 'Protection and safeguarding', body: 'Children’s rights, safety and dignity must guide every interaction. Explain the organisation’s safeguarding standards and how concerns are reported and handled.' },
  { icon: Utensils, title: 'Nutrition and everyday essentials', body: 'Food, clothing, hygiene supplies and other essentials help children feel cared for and ready to learn and participate.' },
  { icon: Users, title: 'Family and community support', body: 'Where safe and appropriate, responsible collaboration with families, caregivers and community services can help strengthen a child’s support network.' }
]
export default function OurWork() {
  return <>
    <PageHero eyebrow="WHAT WE DO" title="Care that responds to the whole child." text="Explore the areas of support that help children feel safe, develop their potential and look towards the future." image="/images/african-children-learning.jpg"/>
    <section className="section-space"><div className="container"><SectionHeading eyebrow="OUR AREAS OF FOCUS" title={<>Support for today. Opportunity for <span>tomorrow.</span></>} text="The descriptions below are a framework. Every Child should confirm which services it currently delivers before this page is published."/><div className="row g-4 mt-2">{detail.map((d,i)=>{const Icon=d.icon;return <div className="col-md-6" key={d.title}><article className="work-detail"><div className="work-icon"><Icon/></div><div><span className="work-number">0{i+1}</span><h3>{d.title}</h3><p>{d.body}</p></div></article></div>})}</div></div></section>
    <section className="blue-band section-space"><div className="container text-center"><span className="eyebrow eyebrow-light">A SHARED RESPONSIBILITY</span><h2>Strong care takes a community.</h2><p>Donors, professionals, volunteers and responsible partners can help strengthen the support available to children.</p><a href="/partners" className="btn btn-gold">Work with Every Child</a></div></section>
  </>
}