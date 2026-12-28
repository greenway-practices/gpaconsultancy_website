import { Link } from 'react-router-dom';
import logo from '../assets/branding/gpa-logo.webp';
export default function Logo(){return <Link to="/" className="brand" aria-label="GPA Consultancy home"><img src={logo} alt="GPA Consultancy" fetchPriority="high" decoding="async"/><span className="sr-only">GPA Consultancy</span></Link>}
