import { useEffect } from 'react'
import { NavLink, useParams, Navigate } from 'react-router-dom'
import { publicImage } from '../assets.js'
import {
  getUnitConfig,
  UNIT_IDS,
  listUnits,
} from './moduleUnits.js'
import Breadcrumbs from '../components/layout/Breadcrumbs.jsx'
import './ModuleUnitPage.css'

function levelVariant(level) {
  if (/منخفض|عادي|مغلق/.test(level)) return 'low'
  if (/متوسط|انتباه|مستلم|قيد/.test(level)) return 'mid'
  return 'high'
}

export default function ModuleUnitPage() {
  const { unitId } = useParams()
  const config = unitId ? getUnitConfig(unitId) : null
  const unitsNav = listUnits().filter((u) => u.id !== unitId)

  useEffect(() => {
    if (config) document.title = config.documentTitle
  }, [config])

  if (!unitId || !UNIT_IDS.includes(unitId) || !config) {
    return <Navigate to="/" replace />
  }

  const crumbs = [
    { to: '/', label: 'الرئيسية' },
    { label: config.title },
  ]

  return (
    <div className="module-page page-container">
      <Breadcrumbs items={crumbs} />

      <div className="module-page__layout">
        <aside className="module-page__aside shell-card" aria-label="وحدات أخرى">
          <p className="module-page__aside-title">وحدات ذات صلة</p>
          <nav className="module-page__nav">
            {unitsNav.map((u) => (
              <NavLink
                key={u.id}
                to={`/units/${u.id}`}
                className="module-page__nav-link"
              >
                <img src={publicImage(u.iconFile)} alt="" width={28} height={28} />
                <span>{u.title}</span>
              </NavLink>
            ))}
          </nav>
        </aside>

        <div className="module-page__content">
          <div className="module-page__actions" role="toolbar" aria-label="إجراءات وهمية">
            <button type="button" className="btn btn--secondary">
              تحديث العرض
            </button>
            <button type="button" className="btn btn--ghost">
              تصدير (وهمي)
            </button>
          </div>

          <header className="module-page__head shell-card">
            <img
              className="module-page__icon"
              src={publicImage(config.iconFile)}
              alt=""
              width={56}
              height={56}
            />
            <div>
              <h1 className="module-page__title">{config.title}</h1>
              <p className="module-page__intro">{config.intro}</p>
            </div>
          </header>

          <div className="module-page__stats">
            {config.stats.map((s) => (
              <div key={s.label} className="module-page__stat shell-card">
                <span className="module-page__stat-value">{s.value}</span>
                <span className="module-page__stat-label">{s.label}</span>
              </div>
            ))}
          </div>

          <section className="module-page__section" aria-labelledby="tbl-h">
            <h2 id="tbl-h" className="module-page__section-title">
              نظرة سريعة (تجريبي)
            </h2>
            <div className="module-page__table-wrap shell-card">
              <table className="module-page__table">
                <thead>
                  <tr>
                    <th scope="col">البند</th>
                    <th scope="col">المستوى</th>
                    <th scope="col">ملاحظة</th>
                  </tr>
                </thead>
                <tbody>
                  {config.rows.map((r) => (
                    <tr key={r.zone}>
                      <td>{r.zone}</td>
                      <td>
                        <span
                          className={`level-badge level-badge--${levelVariant(r.level)}`}
                        >
                          {r.level}
                        </span>
                      </td>
                      <td className="module-page__muted">{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
