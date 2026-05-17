import { publicImage } from '../assets.js'
import './AppHeader.css'

export default function AppHeader() {
  return (
    <header className="app-header" role="banner">
      <div className="app-header__accent" aria-hidden="true" />
      <div className="app-header__inner">
        <div className="app-header__brand">
          <div className="app-header__logo-wrap">
            <img
              className="app-header__logo"
              src={publicImage('شاهين.svg')}
              alt="شاهين"
              width={96}
              height={96}
            />
          </div>
          <div className="app-header__titles">
            <div className="app-header__row">
              <h1 className="app-header__title">نظام شاهين</h1>
              <span className="app-header__pill">نسخة تجريبية</span>
            </div>
            <p className="app-header__subtitle">
              منصة دعم القرار الأمني — واجهة موحّدة للوحدات التشغيلية
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
