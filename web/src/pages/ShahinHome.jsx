import { lazy, Suspense, useEffect } from 'react'
import { publicImage } from '../assets.js'
import ModuleCard from '../components/ModuleCard.jsx'
import { listUnits } from './moduleUnits.js'
import './ShahinHome.css'

const LiveMapPanel = lazy(() => import('../components/LiveMapPanel.jsx'))

const MODULES = listUnits()

export default function ShahinHome() {
  useEffect(() => {
    document.title = 'نظام شاهين — لوحة التحكم'
  }, [])

  return (
    <div className="shahin-home">
      <div className="page-container shahin-home__inner">
        <section className="shahin-hero shell-card" aria-labelledby="hero-title">
          <div className="shahin-hero__content">
            <p className="shahin-hero__eyebrow">منصة موحّدة</p>
            <h1 id="hero-title" className="shahin-hero__title">
              لوحة التحكم الرئيسية
            </h1>
            <p className="shahin-hero__lead">
              نظرة على الخريطة التفاعلية والوحدات التشغيلية لنظام شاهين — واجهة
              تجريبية لعرض التجربة قبل ربط الخدمات الخلفية.
            </p>
          </div>
          <div className="shahin-hero__aside" aria-hidden="true">
            <div className="shahin-hero__stat">
              <span className="shahin-hero__stat-num">4</span>
              <span className="shahin-hero__stat-label">وحدات</span>
            </div>
          </div>
        </section>

        <section
          className="shahin-map-shell shell-card"
          aria-labelledby="map-section-title"
        >
          <header className="shahin-map-shell__head">
            <div>
              <h2 id="map-section-title" className="shahin-map-shell__title">
                الخريطة التفاعلية
              </h2>
              <p className="shahin-map-shell__sub">
                تغطية تقريبية لمنطقة الرياض مع علامات تجريبية للوحدات.
              </p>
            </div>
          </header>
          <div className="shahin-map-shell__body">
            <Suspense
              fallback={
                <div className="shahin-home__map-skeleton" aria-hidden="true" />
              }
            >
              <LiveMapPanel embedded />
            </Suspense>
          </div>
        </section>

        <section
          className="shahin-home__modules shahin-home__panel shell-card"
          aria-labelledby="modules-heading"
        >
          <div className="shahin-home__panel-head">
            <h2 id="modules-heading" className="shahin-home__section-title">
              الوحدات التشغيلية
            </h2>
            <span className="shahin-home__count" aria-label="عدد الوحدات">
              {MODULES.length}
            </span>
          </div>
          <p className="shahin-home__panel-desc">
            اختر وحدة للانتقال إلى صفحتها التفصيلية والإجراءات الوهمية.
          </p>
          <div className="shahin-home__grid">
            {MODULES.map(({ id, title, iconFile, blurb }) => (
              <ModuleCard
                key={id}
                title={title}
                description={blurb}
                iconSrc={publicImage(iconFile)}
                iconAlt=""
                to={`/units/${id}`}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
