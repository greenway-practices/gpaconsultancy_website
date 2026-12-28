import { Mail, Phone, MessageCircle } from 'lucide-react';
import { contact } from '../data/siteData';
export default function FloatingActions(){return <div className="floating-actions"><a href={`tel:${contact.tel}`} aria-label="Call GPA"><Phone/></a><a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email)}`} target="_blank" rel="noreferrer" aria-label="Email GPA"><Mail/></a><a href="/contact" aria-label="Contact GPA"><MessageCircle/></a></div>}
