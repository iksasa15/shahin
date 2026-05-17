import { Outlet } from 'react-router-dom'
import AppHeader from '../AppHeader.jsx'
import SiteFooter from './SiteFooter.jsx'
import './AppLayout.css'

export default function AppLayout() {
  return (
    <div className="app-layout">
      <a href="#main-content" className="skip-link">
        تخطي إلى المحتوى الرئيسي
      </a>
      <AppHeader />
      <main id="main-content" className="app-layout__main" tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
