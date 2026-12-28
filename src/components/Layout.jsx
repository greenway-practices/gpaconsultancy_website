import { useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import FloatingActions from './FloatingActions';
import AssessmentModal from './AssessmentModal';
import PromotionPopup from './PromotionPopup';

export default function Layout({ children }) {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <FloatingActions />
      <AssessmentModal />
      <PromotionPopup />
    </>
  );
}
