import { Link } from 'react-router-dom'
import { MapPin, Mail, Phone, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-4">
            <Logo light />
            <p className="footer-copy mt-4">A safe place to belong. A chance to learn. A future filled with possibility.</p>
            <p className="footer-copy small">Every Child is based in Wakiso, Uganda.</p>
          </div>
          <div className="col-6 col-lg-2">
            <h6>Explore</h6>
            <Link to="/about">About us</Link><Link to="/our-work">Our work</Link><Link to="/stories">Stories</Link><Link to="/impact">Our impact</Link>
          </div>
          <div className="col-6 col-lg-2">
            <h6>Get involved</h6>
            <Link to="/donate">Donate</Link><Link to="/partners">Partner with us</Link><Link to="/contact">Volunteer / enquire</Link>
          </div>
          <div className="col-lg-4">
            <h6>Start a conversation</h6>
            <p className="footer-contact"><MapPin size={16}/> Wakiso, Uganda</p>
            <p className="footer-contact"><Mail size={16}/> Add official email address</p>
            <p className="footer-contact"><Phone size={16}/> Add official phone number</p>
            <Link to="/contact" className="footer-link">Contact Every Child <ArrowUpRight size={15}/></Link>
          </div>
        </div>
        <div className="footer-bottom mt-5 pt-4">
          <span>© {new Date().getFullYear()} Every Child Uganda. All rights reserved.</span>
          <span>Child safety, dignity and privacy come first.</span>
        </div>
      </div>
    </footer>
  )
}