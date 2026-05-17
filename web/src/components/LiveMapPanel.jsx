import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './LiveMapPanel.css'

/** الرياض — نقاط [lat, lng] لـ Leaflet */
const RIYADH_VIEW = [24.7136, 46.7219]
const MAP_MARKERS = [
  { lat: 24.789, lng: 46.638, label: 'تنبؤ' },
  { lat: 24.768, lng: 46.702, label: 'إبلاغ' },
  { lat: 24.672, lng: 46.685, label: 'مراقبة' },
  { lat: 24.723, lng: 46.815, label: 'توزيع' },
]

function makeMarkerIcon() {
  return L.divIcon({
    className: 'live-map__leaflet-divicon',
    html: '<div class="live-map__pin-wrap"><span class="live-map__mb-marker-dot"></span></div>',
    iconSize: [22, 22],
    iconAnchor: [11, 22],
    popupAnchor: [0, -20],
  })
}

export default function LiveMapPanel({ embedded = false }) {
  const mapEl = useRef(null)

  useEffect(() => {
    if (!mapEl.current) return undefined

    const map = L.map(mapEl.current, {
      scrollWheelZoom: true,
      zoomControl: true,
    }).setView(RIYADH_VIEW, 11)

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map)

    const layer = L.layerGroup().addTo(map)
    MAP_MARKERS.forEach(({ lat, lng, label }) => {
      L.marker([lat, lng], { icon: makeMarkerIcon() })
        .bindPopup(
          `<div class="live-map__leaf-popup">${label}</div>`,
          { className: 'live-map__leaflet-popup' },
        )
        .addTo(layer)
    })

    const ro = new ResizeObserver(() => {
      map.invalidateSize()
    })
    ro.observe(mapEl.current)

    return () => {
      ro.disconnect()
      map.remove()
    }
  }, [])

  const sectionClass = embedded
    ? 'live-map live-map--embedded'
    : 'live-map'

  return (
    <section className={sectionClass} aria-labelledby="live-map-heading">
      <div className="live-map__frame">
        <div className="live-map__basemap">
          <div ref={mapEl} className="live-map__leaflet" role="presentation" />
        </div>

        <div className="live-map__toolbar">
          <span className="live-map__badge">OSM</span>
          {embedded ? (
            <h2 id="live-map-heading" className="sr-only">
              خريطة تفاعلية لمنطقة الرياض
            </h2>
          ) : (
            <h2 id="live-map-heading" className="live-map__title">
              خريطة تفاعلية — الرياض
            </h2>
          )}
        </div>

        <div className="live-map__footer">
          <p className="live-map__hint">
            {embedded
              ? 'بلاطات OpenStreetMap — للتجربة فقط.'
              : 'خريطة حقيقية بدون مفتاح API — بلاطات مجانية من مجتمع OpenStreetMap (للتطوير؛ للإنتاج راجع سياسة الاستخدام).'}
          </p>
        </div>
      </div>
    </section>
  )
}
