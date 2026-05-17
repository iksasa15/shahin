import './SiteFooter.css'

export default function SiteFooter() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="site-footer__inner">
        <p className="site-footer__line">
          <strong>نظام شاهين</strong> — واجهة تجريبية لعرض المفاهيم فقط. لا تُستخدم
          للقرارات التشغيلية دون اعتماد رسمي.
        </p>
        <p className="site-footer__meta">
          © {new Date().getFullYear()} — إخلاء مسؤولية: البيانات والخرائط المعروضة
          للتجربة وقد لا تكون دقيقة أو محدّثة.
        </p>
      </div>
    </footer>
  )
}
