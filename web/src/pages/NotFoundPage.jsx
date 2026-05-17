import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './NotFoundPage.css'

export default function NotFoundPage() {
  useEffect(() => {
    document.title = 'شاهين — الصفحة غير موجودة'
  }, [])

  return (
    <div className="not-found">
      <div className="not-found__card">
        <p className="not-found__code" aria-hidden="true">
          404
        </p>
        <h1 className="not-found__title">الصفحة غير موجودة</h1>
        <p className="not-found__desc">
          الرابط الذي طلبته غير متوفر أو تم نقله. تحقق من العنوان أو ارجع إلى
          لوحة التحكم.
        </p>
        <Link to="/" className="btn btn--primary">
          العودة للرئيسية
        </Link>
      </div>
    </div>
  )
}
