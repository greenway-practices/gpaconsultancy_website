import { useEffect, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';
import MegaMenu from './MegaMenu';
import { contact } from '../data/siteData';
import { openAssessment } from './AssessmentModal';

export default function Header(){
  const [mobile,setMobile]=useState(false);
  const [mega,setMega]=useState(false);
  const location=useLocation();
  useEffect(()=>{setMobile(false);setMega(false)},[location.pathname]);
  useEffect(()=>{
    const onKeyDown=(event)=>{ if(event.key==='Escape'){ setMega(false); setMobile(false); } };
    window.addEventListener('keydown',onKeyDown);
    return ()=>window.removeEventListener('keydown',onKeyDown);
  },[]);
  return <header className="site-header">
    <div className="utility"><div className="container utility-inner"><span>Medical Billing • RCM • Credentialing • Practice Growth</span><a href={`tel:${contact.tel}`}><Phone size={14}/>{contact.phone}</a></div></div>
    <div className="container nav-shell">
      <Logo/>
      <button className="mobile-toggle" onClick={()=>setMobile(v=>!v)} aria-label="Toggle navigation">{mobile?<X/>:<Menu/>}</button>
      <nav className={`main-nav ${mobile?'open':''}`}>
        <NavLink to="/">Home</NavLink><NavLink to="/about-gpa">About GPA</NavLink>
        <div className={`nav-mega-wrap ${mega ? 'is-open' : ''}`} onMouseEnter={()=>{ if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setMega(true); }} onMouseLeave={()=>{ if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setMega(false); }}>
          <button
            className="nav-link-button"
            onClick={()=>{ if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) setMega(v=>!v); }}
            aria-expanded={mega}
            aria-haspopup="true"
            aria-controls="gpa-solutions-menu"
          >Solutions <ChevronDown size={15}/></button>
          <div id="gpa-solutions-menu"><MegaMenu onClose={()=>setMega(false)}/></div>
        </div>
        <NavLink to="/specialties">Specialties</NavLink><NavLink to="/why-gpa">Why GPA</NavLink><NavLink to="/blog">Blog</NavLink><NavLink to="/contact">Contact</NavLink>
        <button className="mobile-nav-assessment btn btn-primary" type="button" onClick={()=>{setMobile(false);openAssessment();}}>Free Assessment <span>↗</span></button>
      </nav>
      <div className="nav-cta"><a className="nav-phone" href={`tel:${contact.tel}`}><Phone size={16}/><span>{contact.phone}</span></a><button className="btn btn-primary btn-small" type="button" onClick={openAssessment}>Free Assessment <span>↗</span></button></div>
    </div>
    <div className="gpa-christmas-tickers" role="region" aria-label="GPA Consultancy Christmas offers">
      <div className="gpa-announcement gpa-christmas-ticker gpa-christmas-ticker-one">
        <div className="gpa-announcement-track">
          {Array.from({length: 2}).map((_, index) => (
            <div className="gpa-announcement-group gpa-christmas-ticker-group" key={index}>
              <span className="gpa-ticker-decoration">🎄</span>
              <span className="gpa-announcement-highlight"><span>🎁</span> A CHRISTMAS GIFT FOR YOUR PRACTICE</span>
              <span className="gpa-announcement-star">✦</span>
              <span className="gpa-ticker-brand"><span className="gpa-ticker-brand-mark">✦</span> GPA CONSULTANCY</span>
              <span className="gpa-announcement-star">✦</span>
              <span>🎅 MERRY CHRISTMAS FROM GPA CONSULTANCY</span>
              <span className="gpa-announcement-star">✦</span>
              <span>THIS CHRISTMAS, PAY LESS FOR MEDICAL BILLING</span>
              <span className="gpa-announcement-star">✦</span>
              <span>EXPERT BILLING SERVICES AT JUST <b className="gpa-announcement-offer">2.39%</b></span>
              <span className="gpa-announcement-star">✦</span>
              <span>FREE BILLING AUDIT • FREE PRACTICE AUDIT</span>
              <span className="gpa-announcement-star">✦</span>
              <span className="gpa-announcement-highlight"><span>🎁</span> A CHRISTMAS GIFT FOR YOUR PRACTICE</span>
              <span className="gpa-ticker-decoration">🎄</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </header>;
}
