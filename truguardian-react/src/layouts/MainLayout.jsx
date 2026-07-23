import { Outlet } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import ConsultationModal from '../components/common/ConsultationModal'
import BackToTop from '../components/common/BackToTop'
import useScrollToTop from '../hooks/useScrollToTop'

export default function MainLayout() {
  useScrollToTop()

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <ConsultationModal />
      <BackToTop />
    </>
  )
}
