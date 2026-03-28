import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef, useCallback } from 'react'

export const Route = createFileRoute('/')({
  component: NextGenNepal,
})

// ─── Data ───────────────────────────────────────────────────────────────────

const WHATSAPP_NUMBER = '9779765369796'

const ROUTES_DATA = [
  { id: 'suj', from: 'Surkhet', to: 'Jumla', fromNp: 'सुर्खेत', toNp: 'जुम्ला', duration: '8-10 hrs', durationNp: '८-१० घण्टा', seatPrice: 1500, vehiclePrice: 35000, distance: '~220 km' },
  { id: 'suk', from: 'Surkhet', to: 'Kalikot', fromNp: 'सुर्खेत', toNp: 'कालिकोट', duration: '6-8 hrs', durationNp: '६-८ घण्टा', seatPrice: 1200, vehiclePrice: 28000, distance: '~180 km' },
  { id: 'sum', from: 'Surkhet', to: 'Mugu', fromNp: 'सुर्खेत', toNp: 'मुगु', duration: '12-14 hrs', durationNp: '१२-१४ घण्टा', seatPrice: 2500, vehiclePrice: 55000, distance: '~320 km' },
  { id: 'suh', from: 'Surkhet', to: 'Humla', fromNp: 'सुर्खेत', toNp: 'हुम्ला', duration: '14-16 hrs', durationNp: '१४-१६ घण्टा', seatPrice: 3000, vehiclePrice: 65000, distance: '~380 km' },
  { id: 'juk', from: 'Jumla', to: 'Kalikot', fromNp: 'जुम्ला', toNp: 'कालिकोट', duration: '3-4 hrs', durationNp: '३-४ घण्टा', seatPrice: 800, vehiclePrice: 18000, distance: '~80 km' },
  { id: 'kam', from: 'Kalikot', to: 'Mugu', fromNp: 'कालिकोट', toNp: 'मुगु', duration: '4-5 hrs', durationNp: '४-५ घण्टा', seatPrice: 1200, vehiclePrice: 25000, distance: '~110 km' },
]

const REVIEWS = [
  { name: 'Ramesh Shahi', nameNp: 'रमेश शाही', location: 'Jumla', rating: 5, text: 'Excellent service! The Force Hiace was comfortable and the driver was very professional. Highly recommend Next Gen Nepal.', textNp: 'उत्कृष्ट सेवा! फोर्स हाइस आरामदायक थियो र चालक धेरै व्यावसायिक थिए। नेक्स्ट जेन नेपाललाई अत्यधिक सिफारिस गर्छु।' },
  { name: 'Sita Budha', nameNp: 'सीता बुढा', location: 'Humla', rating: 5, text: 'Fixed prices with no surprises. The WhatsApp booking was so easy. Great journey from Surkhet to Humla!', textNp: 'कुनै आश्चर्य बिना निश्चित मूल्य। WhatsApp बुकिङ धेरै सजिलो थियो। सुर्खेतबाट हुम्लासम्मको यात्रा शानदार भयो!' },
  { name: 'Bir Bahadur KC', nameNp: 'बीर बहादुर के.सी.', location: 'Kalikot', rating: 5, text: 'Safe and on-time. The vehicle is well-maintained and clean. Best transport service in Karnali Province!', textNp: 'सुरक्षित र समयमा। सवारीसाधन राम्रोसँग मर्मत गरिएको र सफा छ। कर्णाली प्रदेशमा सबैभन्दा राम्रो यातायात सेवा!' },
  { name: 'Maya Rokaya', nameNp: 'माया रोकाया', location: 'Mugu', rating: 4, text: 'Very comfortable journey to Mugu. The 25-seater had enough space for luggage. Would definitely book again.', textNp: 'मुगुसम्मको धेरै आरामदायक यात्रा। २५ सिटरमा सामानको लागि पर्याप्त ठाउँ थियो। पक्कै फेरि बुक गर्नेछु।' },
]

const FEATURES = [
  { icon: '🛡️', title: 'Safety First', titleNp: 'सुरक्षा पहिले', desc: 'GPS-tracked vehicles, experienced drivers, and regular maintenance checks.', descNp: 'GPS ट्र्याक गरिएका सवारी, अनुभवी चालक, र नियमित मर्मत जाँच।' },
  { icon: '💺', title: 'Premium Comfort', titleNp: 'उत्कृष्ट सुविधा', desc: '25-seat Force Hiace with spacious seating, suspension, and luggage space.', descNp: '२५ सिटको फोर्स हाइस, विशाल सिट, सस्पेन्सन, र सामान राख्ने ठाउँ।' },
  { icon: '💰', title: 'Fixed Prices', titleNp: 'निश्चित मूल्य', desc: 'No haggling, no hidden fees. The price you see is what you pay.', descNp: 'कुनै मोलभाउ छैन, कुनै लुकेको शुल्क छैन। जे देख्नुहुन्छ त्यही तिर्नुहुन्छ।' },
  { icon: '📱', title: 'WhatsApp Booking', titleNp: 'WhatsApp बुकिङ', desc: 'Book your seat or full vehicle instantly via WhatsApp. Quick and easy.', descNp: 'WhatsApp मार्फत तुरुन्त आफ्नो सिट वा पूरा गाडी बुक गर्नुहोस्।' },
  { icon: '🕐', title: '24/7 Support', titleNp: '२४/७ सहायता', desc: 'Our team is always available to assist you before and during your journey.', descNp: 'हाम्रो टोली यात्रा अघि र दौरान सहयोग गर्न सधैं उपलब्ध छ।' },
  { icon: '🗺️', title: 'Local Expertise', titleNp: 'स्थानीय विशेषज्ञता', desc: 'Deep knowledge of Karnali mountain routes for safe and efficient travel.', descNp: 'कर्णाली पहाडी मार्गहरूको गहिरो ज्ञान सुरक्षित र कुशल यात्राको लागि।' },
]

const AMENITIES = [
  { icon: '❄️', label: 'Air Conditioned', labelNp: 'एयर कन्डिसन' },
  { icon: '🎵', label: 'Music System', labelNp: 'म्युजिक सिस्टम' },
  { icon: '🪟', label: 'Tinted Windows', labelNp: 'टिन्टेड झ्याल' },
  { icon: '💡', label: 'Interior Lighting', labelNp: 'भित्री प्रकाश' },
  { icon: '🧳', label: 'Luggage Space', labelNp: 'सामान राख्ने ठाउँ' },
  { icon: '🚗', label: '4WD Capable', labelNp: '४ व्हील ड्राइभ' },
  { icon: '🛡️', label: 'Insurance Cover', labelNp: 'बीमा कवर' },
  { icon: '📡', label: 'GPS Tracking', labelNp: 'GPS ट्र्याकिङ' },
]

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatNPR(n: number) {
  return `NPR ${n.toLocaleString('en-IN')}`
}

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            observer.unobserve(e.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  })
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={s <= rating ? 'star-filled' : 'star-empty'}>★</span>
      ))}
    </div>
  )
}

function Clock({ dark }: { dark: boolean }) {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  return (
    <span className={`text-sm font-mono ${dark ? 'text-amber-300' : 'text-amber-600'}`}>
      {time.toLocaleTimeString('en-US', { hour12: true, timeZone: 'Asia/Kathmandu' })} NPT
    </span>
  )
}

// ─── Bill Modal ───────────────────────────────────────────────────────────────

interface BillData {
  route: string
  from: string
  to: string
  duration: string
  date: string
  serviceType: string
  serviceKey: string
  passengers: number
  seatPrice: number
  vehiclePrice: number
  totalPrice: number
  bookingRef: string
  name: string
  phone: string
}

function BillModal({ bill, onClose, dark, lang }: { bill: BillData; onClose: () => void; dark: boolean; lang: 'en' | 'np' }) {
  const t = lang === 'en'
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div
        className={`rounded-2xl max-w-md w-full p-8 shadow-2xl ${dark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="text-center mb-6">
          <div className="text-4xl mb-2">🚐</div>
          <h2 className="text-2xl font-bold gradient-text">Next Gen Nepal</h2>
          <p className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
            {t ? 'Booking Confirmation' : 'बुकिङ पुष्टि'}
          </p>
        </div>

        {/* Bill Details */}
        <div className={`rounded-xl p-4 mb-4 space-y-3 ${dark ? 'bg-gray-800' : 'bg-gray-50'}`}>
          {[
            [t ? 'Booking Ref' : 'बुकिङ रेफ', bill.bookingRef],
            [t ? 'Route' : 'मार्ग', bill.route],
            [t ? 'Travel Date' : 'यात्रा मिति', bill.date],
            [t ? 'Duration' : 'अवधि', bill.duration],
            [t ? 'Service Type' : 'सेवा प्रकार', bill.serviceType],
            [t ? 'Passengers' : 'यात्री', bill.passengers.toString()],
            ...(bill.name ? [[t ? 'Name' : 'नाम', bill.name]] : []),
            ...(bill.phone ? [[t ? 'Mobile' : 'मोबाइल', bill.phone]] : []),
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between text-sm">
              <span className={dark ? 'text-gray-400' : 'text-gray-600'}>{label}</span>
              <span className="font-semibold">{value}</span>
            </div>
          ))}
          <div className={`border-t pt-3 flex justify-between font-bold text-lg ${dark ? 'border-gray-700' : 'border-gray-200'}`}>
            <span>{t ? 'Total Amount' : 'कुल रकम'}</span>
            <span className="text-amber-500">{formatNPR(bill.totalPrice)}</span>
          </div>
        </div>

        <p className={`text-xs text-center mb-6 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
          {t
            ? 'Please save this bill and show it to the driver on boarding.'
            : 'कृपया यो बिल सुरक्षित गर्नुहोस् र चढ्दा चालकलाई देखाउनुहोस्।'}
        </p>

        <div className="flex gap-3">
          <button
            onClick={() => {
              const svcLabel = bill.serviceKey === 'vehicle' ? 'Full Vehicle (25-Seater)' : bill.serviceKey === 'group' ? 'Group Tour' : 'Rent a Seat'
              const passengerLines = bill.serviceKey !== 'vehicle'
                ? `👥 Passengers: ${bill.passengers}\n💺 Rate/Seat: Rs. ${bill.seatPrice.toLocaleString()}`
                : `🚌 Vehicle Rate: Rs. ${bill.vehiclePrice.toLocaleString()}`
              const nameLine = bill.name ? `👤 Name: ${bill.name}\n` : ''
              const phoneLine = bill.phone ? `📱 WhatsApp: ${bill.phone}\n` : ''
              const msg =
`🚌 *NEXT GEN NEPAL — BOOKING*
━━━━━━━━━━━━━━━━━━━━━━━
📋 Ref: ${bill.bookingRef}

📍 From: ${bill.from}
📍 To: ${bill.to}
📅 Date: ${bill.date}
⏱️ Duration: ${bill.duration}

🚌 Service: ${svcLabel}
${passengerLines}

💰 *TOTAL: Rs. ${bill.totalPrice.toLocaleString()}*

━━━━━━━━━━━━━━━━━━━━━━━
${nameLine}${phoneLine}
━━━━━━━━━━━━━━━━━━━━━━━
✅ Please confirm my booking!`
              window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank')
            }}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white rounded-xl py-3 font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <span>📱</span> {t ? 'Book via WhatsApp' : 'WhatsApp बुकिङ'}
          </button>
          <button
            onClick={onClose}
            className={`px-4 rounded-xl font-semibold transition-colors ${dark ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-800'}`}
          >
            {t ? 'Close' : 'बन्द गर्नुहोस्'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Review Modal ─────────────────────────────────────────────────────────────

function ReviewModal({ onClose, onSubmit, dark, lang }: { onClose: () => void; onSubmit: (r: typeof REVIEWS[0]) => void; dark: boolean; lang: 'en' | 'np' }) {
  const t = lang === 'en'
  const [name, setName] = useState('')
  const [location, setLocation] = useState('')
  const [rating, setRating] = useState(5)
  const [text, setText] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !text) return
    onSubmit({ name, nameNp: name, location, rating, text, textNp: text })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div
        className={`rounded-2xl max-w-lg w-full p-8 shadow-2xl ${dark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold mb-6">{t ? 'Share Your Experience' : 'आफ्नो अनुभव साझा गर्नुहोस्'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={`block text-sm font-medium mb-1 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
              {t ? 'Your Name' : 'तपाईंको नाम'}
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className={`w-full rounded-xl px-4 py-3 border text-sm ${dark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'}`}
            />
          </div>
          <div>
            <label className={`block text-sm font-medium mb-1 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
              {t ? 'Location (e.g., Jumla)' : 'स्थान (जस्तै: जुम्ला)'}
            </label>
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className={`w-full rounded-xl px-4 py-3 border text-sm ${dark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'}`}
            />
          </div>
          <div>
            <label className={`block text-sm font-medium mb-2 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
              {t ? 'Rating' : 'मूल्याङ्कन'}
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setRating(s)}
                  className={`text-2xl transition-transform hover:scale-110 ${s <= rating ? 'star-filled' : 'star-empty'}`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className={`block text-sm font-medium mb-1 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
              {t ? 'Your Review' : 'तपाईंको समीक्षा'}
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              required
              rows={4}
              className={`w-full rounded-xl px-4 py-3 border text-sm resize-none ${dark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'}`}
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-amber-500 hover:bg-amber-600 text-white rounded-xl py-3 font-semibold transition-colors"
            >
              {t ? 'Submit Review' : 'समीक्षा पेश गर्नुहोस्'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className={`px-6 rounded-xl font-semibold transition-colors ${dark ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
            >
              {t ? 'Cancel' : 'रद्द'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ─── Main Component ──────────────────────────────────────────────────────────

function NextGenNepal() {
  const [dark, setDark] = useState(false)
  const [lang, setLang] = useState<'en' | 'np'>('en')
  const [bill, setBill] = useState<BillData | null>(null)
  const [showReviewModal, setShowReviewModal] = useState(false)
  const [reviews, setReviews] = useState(REVIEWS)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [stats, setStats] = useState({ journeys: 0, routes: 0, satisfaction: 0 })

  // Booking form state
  const [bookRoute, setBookRoute] = useState('')
  const [bookDate, setBookDate] = useState('')
  const [serviceType, setServiceType] = useState<'seat' | 'vehicle' | 'group'>('seat')
  const [passengers, setPassengers] = useState(1)
  const [bookName, setBookName] = useState('')
  const [bookPhone, setBookPhone] = useState('')

  const t = lang === 'en'

  // Scroll reveal
  useScrollReveal()

  // Animate stats counter
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let j = 0, r = 0, s = 0
          const interval = setInterval(() => {
            j = Math.min(j + 25, 5000)
            r = Math.min(r + 1, 6)
            s = Math.min(s + 2, 98)
            setStats({ journeys: j, routes: r, satisfaction: s })
            if (j >= 5000 && r >= 6 && s >= 98) clearInterval(interval)
          }, 30)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    const el = document.getElementById('stats-section')
    if (el) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Scroll to top button
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Dark mode class on html
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  // Live price calculation
  const selectedRoute = ROUTES_DATA.find((r) => r.id === bookRoute)
  const livePrice = useCallback(() => {
    if (!selectedRoute) return 0
    if (serviceType === 'vehicle') return selectedRoute.vehiclePrice
    if (serviceType === 'group') return selectedRoute.vehiclePrice * 0.9
    return selectedRoute.seatPrice * passengers
  }, [selectedRoute, serviceType, passengers])

  const handleGenerateBill = () => {
    if (!bookRoute || !bookDate) return
    const route = selectedRoute!
    setBill({
      route: `${route.from} ↔ ${route.to}`,
      from: route.from,
      to: route.to,
      duration: t ? route.duration : route.durationNp,
      date: bookDate,
      serviceType: serviceType === 'seat' ? (t ? 'Per Seat' : 'प्रति सिट') : serviceType === 'vehicle' ? (t ? 'Full Vehicle' : 'पूरा गाडी') : (t ? 'Group Tour' : 'समूह यात्रा'),
      serviceKey: serviceType,
      passengers,
      seatPrice: route.seatPrice,
      vehiclePrice: route.vehiclePrice,
      totalPrice: livePrice(),
      bookingRef: 'NGN-' + Date.now().toString(36).toUpperCase(),
      name: bookName,
      phone: bookPhone,
    })
  }

  const bg = dark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'
  const card = dark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'
  const muted = dark ? 'text-gray-400' : 'text-gray-500'

  return (
    <div className={`min-h-screen ${bg} transition-colors duration-300`}>

      {/* ── Navbar ── */}
      <nav className={`fixed top-0 left-0 right-0 z-40 ${dark ? 'bg-gray-950/95 border-gray-800' : 'bg-white/95 border-gray-200'} border-b backdrop-blur-md`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl">🚐</span>
            <div>
              <div className="font-bold text-sm leading-tight gradient-text">Next Gen Nepal</div>
              <div className={`text-xs ${muted}`}>
                {t ? 'Karnali Transport' : 'कर्णाली यातायात'}
              </div>
            </div>
          </a>

          {/* Nav links - hidden on small screens */}
          <div className={`hidden md:flex items-center gap-6 text-sm font-medium ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
            {[
              ['#routes', t ? 'Routes' : 'मार्ग'],
              ['#booking', t ? 'Book Now' : 'बुक गर्नुहोस्'],
              ['#vehicle', t ? 'Vehicle' : 'गाडी'],
              ['#reviews', t ? 'Reviews' : 'समीक्षा'],
            ].map(([href, label]) => (
              <a key={href} href={href} className="hover:text-amber-500 transition-colors">{label}</a>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2 shrink-0">
            <Clock dark={dark} />
            <button
              onClick={() => setLang(lang === 'en' ? 'np' : 'en')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${dark ? 'bg-gray-800 hover:bg-gray-700 text-gray-200' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}
            >
              {lang === 'en' ? 'नेपाली' : 'English'}
            </button>
            <button
              onClick={() => setDark(!dark)}
              className={`p-2 rounded-lg transition-colors ${dark ? 'bg-gray-800 hover:bg-gray-700 text-yellow-300' : 'bg-gray-100 hover:bg-gray-200 text-gray-600'}`}
            >
              {dark ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section id="hero" className="hero-bg min-h-screen flex flex-col items-center justify-center text-white pt-16 px-4 relative">
        <div className="max-w-4xl mx-auto text-center z-10 relative">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/40 rounded-full px-4 py-1.5 text-amber-300 text-sm font-medium mb-6 reveal">
            <span>🏔️</span>
            <span>{t ? 'Karnali Province, Nepal' : 'कर्णाली प्रदेश, नेपाल'}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold mb-6 reveal leading-tight">
            {t ? (
              <>Travel Across<br /><span className="gradient-text">Karnali</span> with Confidence</>
            ) : (
              <>आत्मविश्वासका साथ<br /><span className="gradient-text">कर्णाली</span> भ्रमण गर्नुहोस्</>
            )}
          </h1>

          <p className="text-lg sm:text-xl text-blue-100 mb-8 max-w-2xl mx-auto reveal leading-relaxed">
            {t
              ? 'Nepal\'s most reliable Force Hiace 25-seater service connecting Surkhet, Jumla, Kalikot, Mugu & Humla. Safe. Comfortable. Fixed Prices.'
              : 'सुर्खेत, जुम्ला, कालिकोट, मुगु र हुम्लालाई जोड्ने नेपालको सबैभन्दा भरपर्दो फोर्स हाइस २५ सिटर सेवा। सुरक्षित। आरामदायक। निश्चित मूल्य।'}
          </p>

          <div className="flex flex-wrap gap-4 justify-center reveal">
            <a
              href="#booking"
              className="bg-amber-500 hover:bg-amber-400 text-white font-bold px-8 py-4 rounded-2xl text-lg transition-all hover:scale-105 shadow-lg shadow-amber-500/30"
            >
              {t ? '🎫 Book a Seat Now' : '🎫 अहिले सिट बुक गर्नुहोस्'}
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello, I want to book a ride with Next Gen Nepal.')}`}
              target="_blank"
              rel="noreferrer"
              className="bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-2xl text-lg transition-all hover:scale-105 shadow-lg shadow-green-500/30"
            >
              {t ? '📱 WhatsApp Us' : '📱 WhatsApp गर्नुहोस्'}
            </a>
          </div>

          {/* Route badges */}
          <div className="flex flex-wrap gap-2 justify-center mt-10 reveal">
            {['Surkhet', 'Jumla', 'Kalikot', 'Mugu', 'Humla'].map((city) => (
              <span key={city} className="bg-white/10 border border-white/20 text-white px-4 py-1.5 rounded-full text-sm font-medium backdrop-blur-sm">
                📍 {city}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/60 text-2xl">↓</div>
      </section>

      {/* ── Stats ── */}
      <section id="stats-section" className={`py-16 ${dark ? 'bg-gray-900' : 'bg-amber-50'}`}>
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: `${stats.journeys.toLocaleString()}+`, label: t ? 'Journeys Completed' : 'यात्रा पूरा भएका', icon: '🚐' },
            { value: stats.routes.toString(), label: t ? 'Active Routes' : 'सक्रिय मार्गहरू', icon: '🗺️' },
            { value: `${stats.satisfaction}%`, label: t ? 'Satisfaction Rate' : 'सन्तुष्टि दर', icon: '⭐' },
            { value: '24/7', label: t ? 'Customer Support' : 'ग्राहक सहायता', icon: '📞' },
          ].map(({ value, label, icon }) => (
            <div key={label} className={`reveal card-hover rounded-2xl p-6 border ${card}`}>
              <div className="text-4xl mb-2">{icon}</div>
              <div className="text-3xl font-extrabold text-amber-500 mb-1">{value}</div>
              <div className={`text-sm font-medium ${muted}`}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 reveal">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
              {t ? 'Why Choose ' : 'किन रोज्ने '}<span className="gradient-text">Next Gen Nepal?</span>
            </h2>
            <p className={`text-lg ${muted}`}>
              {t ? 'The most trusted transport service across Karnali Province' : 'कर्णाली प्रदेशभरको सबैभन्दा विश्वसनीय यातायात सेवा'}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <div
                key={f.title}
                className={`reveal card-hover rounded-2xl p-6 border ${card}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-lg font-bold mb-2">{t ? f.title : f.titleNp}</h3>
                <p className={`text-sm leading-relaxed ${muted}`}>{t ? f.desc : f.descNp}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Routes & Pricing ── */}
      <section id="routes" className={`py-20 px-4 ${dark ? 'bg-gray-900' : 'bg-slate-50'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 reveal">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
              {t ? 'Routes & ' : 'मार्ग र '}<span className="gradient-text">{t ? 'Pricing' : 'मूल्य'}</span>
            </h2>
            <p className={`text-lg ${muted}`}>
              {t ? 'Transparent, fixed prices for all routes' : 'सबै मार्गहरूको लागि पारदर्शी, निश्चित मूल्य'}
            </p>
          </div>

          {/* Desktop table */}
          <div className={`hidden md:block reveal rounded-2xl overflow-hidden border ${card}`}>
            <table className="w-full">
              <thead className={`${dark ? 'bg-gray-800' : 'bg-amber-50'}`}>
                <tr>
                  {[
                    t ? 'Route' : 'मार्ग',
                    t ? 'Distance' : 'दूरी',
                    t ? 'Duration' : 'अवधि',
                    t ? 'Per Seat' : 'प्रति सिट',
                    t ? 'Full Vehicle (25 seats)' : 'पूरा गाडी (२५ सिट)',
                    t ? 'Action' : 'कार्य',
                  ].map((h) => (
                    <th key={h} className={`px-4 py-4 text-left text-sm font-semibold ${dark ? 'text-gray-300' : 'text-gray-700'}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROUTES_DATA.map((route, i) => (
                  <tr
                    key={route.id}
                    className={`border-t transition-colors ${dark ? 'border-gray-800 hover:bg-gray-800/50' : 'border-gray-100 hover:bg-amber-50/50'}`}
                  >
                    <td className="px-4 py-4">
                      <div className="font-semibold text-sm">
                        {t ? `${route.from} ↔ ${route.to}` : `${route.fromNp} ↔ ${route.toNp}`}
                      </div>
                    </td>
                    <td className={`px-4 py-4 text-sm ${muted}`}>{route.distance}</td>
                    <td className={`px-4 py-4 text-sm ${muted}`}>{t ? route.duration : route.durationNp}</td>
                    <td className="px-4 py-4">
                      <span className="font-bold text-amber-500">{formatNPR(route.seatPrice)}</span>
                    </td>
                    <td className="px-4 py-4">
                      <span className="font-bold text-blue-500">{formatNPR(route.vehiclePrice)}</span>
                    </td>
                    <td className="px-4 py-4">
                      <button
                        onClick={() => { setBookRoute(route.id); document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' }) }}
                        className="bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
                      >
                        {t ? 'Book' : 'बुक'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden space-y-4">
            {ROUTES_DATA.map((route) => (
              <div key={route.id} className={`reveal rounded-2xl p-5 border ${card}`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-base">
                    {t ? `${route.from} ↔ ${route.to}` : `${route.fromNp} ↔ ${route.toNp}`}
                  </h3>
                  <button
                    onClick={() => { setBookRoute(route.id); document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' }) }}
                    className="bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                  >
                    {t ? 'Book' : 'बुक'}
                  </button>
                </div>
                <div className={`text-xs ${muted} mb-3`}>{route.distance} · {t ? route.duration : route.durationNp}</div>
                <div className="flex gap-6">
                  <div>
                    <div className={`text-xs ${muted} mb-0.5`}>{t ? 'Per Seat' : 'प्रति सिट'}</div>
                    <div className="font-bold text-amber-500">{formatNPR(route.seatPrice)}</div>
                  </div>
                  <div>
                    <div className={`text-xs ${muted} mb-0.5`}>{t ? 'Full Vehicle' : 'पूरा गाडी'}</div>
                    <div className="font-bold text-blue-500">{formatNPR(route.vehiclePrice)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Booking Form ── */}
      <section id="booking" className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 reveal">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
              {t ? 'Book Your ' : 'आफ्नो '}<span className="gradient-text">{t ? 'Journey' : 'यात्रा बुक'}</span>{!t && ' गर्नुहोस्'}
            </h2>
            <p className={`text-lg ${muted}`}>
              {t ? 'Fill in the details and generate your booking bill instantly' : 'विवरण भर्नुहोस् र तुरुन्त बुकिङ बिल उत्पन्न गर्नुहोस्'}
            </p>
          </div>

          <div className={`reveal rounded-3xl border p-8 shadow-xl ${card}`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Route */}
              <div className="sm:col-span-2">
                <label className={`block text-sm font-semibold mb-2 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t ? '🗺️ Select Route' : '🗺️ मार्ग चयन गर्नुहोस्'}
                </label>
                <select
                  value={bookRoute}
                  onChange={(e) => setBookRoute(e.target.value)}
                  className={`w-full rounded-xl px-4 py-3 border text-sm ${dark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'}`}
                >
                  <option value="">{t ? '-- Choose a route --' : '-- मार्ग छान्नुहोस् --'}</option>
                  {ROUTES_DATA.map((r) => (
                    <option key={r.id} value={r.id}>
                      {t ? `${r.from} ↔ ${r.to}` : `${r.fromNp} ↔ ${r.toNp}`}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div>
                <label className={`block text-sm font-semibold mb-2 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t ? '📅 Travel Date' : '📅 यात्रा मिति'}
                </label>
                <input
                  type="date"
                  value={bookDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setBookDate(e.target.value)}
                  className={`w-full rounded-xl px-4 py-3 border text-sm ${dark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'}`}
                />
              </div>

              {/* Service type */}
              <div>
                <label className={`block text-sm font-semibold mb-2 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t ? '🎫 Service Type' : '🎫 सेवा प्रकार'}
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value as 'seat' | 'vehicle' | 'group')}
                  className={`w-full rounded-xl px-4 py-3 border text-sm ${dark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'}`}
                >
                  <option value="seat">{t ? 'Per Seat' : 'प्रति सिट'}</option>
                  <option value="vehicle">{t ? 'Full Vehicle (25 seats)' : 'पूरा गाडी (२५ सिट)'}</option>
                  <option value="group">{t ? 'Group Tour (10% off full vehicle)' : 'समूह यात्रा (पूरा गाडीमा १०% छूट)'}</option>
                </select>
              </div>

              {/* Passengers - only for seat */}
              {serviceType === 'seat' && (
                <div className="sm:col-span-2">
                  <label className={`block text-sm font-semibold mb-2 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {t ? '👥 Number of Passengers' : '👥 यात्री संख्या'}: <span className="text-amber-500">{passengers}</span>
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={25}
                    value={passengers}
                    onChange={(e) => setPassengers(Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                  <div className={`flex justify-between text-xs mt-1 ${muted}`}>
                    <span>1</span><span>13</span><span>25</span>
                  </div>
                </div>
              )}

              {/* Name */}
              <div>
                <label className={`block text-sm font-semibold mb-2 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t ? '👤 Your Name' : '👤 तपाईंको नाम'}
                </label>
                <input
                  type="text"
                  value={bookName}
                  onChange={(e) => setBookName(e.target.value)}
                  placeholder={t ? 'Enter your full name' : 'पूरा नाम लेख्नुहोस्'}
                  className={`w-full rounded-xl px-4 py-3 border text-sm ${dark ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500' : 'bg-white border-gray-300 placeholder-gray-400'}`}
                />
              </div>

              {/* Mobile Number */}
              <div>
                <label className={`block text-sm font-semibold mb-2 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t ? '📱 Mobile Number' : '📱 मोबाइल नम्बर'}
                </label>
                <input
                  type="tel"
                  value={bookPhone}
                  onChange={(e) => setBookPhone(e.target.value)}
                  placeholder={t ? 'Enter your mobile number' : 'मोबाइल नम्बर लेख्नुहोस्'}
                  className={`w-full rounded-xl px-4 py-3 border text-sm ${dark ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500' : 'bg-white border-gray-300 placeholder-gray-400'}`}
                />
              </div>

              {/* Live price preview */}
              {bookRoute && (
                <div className={`sm:col-span-2 rounded-2xl p-5 ${dark ? 'bg-amber-900/30 border border-amber-700/40' : 'bg-amber-50 border border-amber-200'}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className={`text-sm font-medium ${dark ? 'text-amber-300' : 'text-amber-700'} mb-1`}>
                        {t ? '💰 Estimated Price' : '💰 अनुमानित मूल्य'}
                      </div>
                      <div className="text-3xl font-extrabold text-amber-500">
                        {formatNPR(livePrice())}
                      </div>
                      {serviceType === 'seat' && (
                        <div className={`text-xs mt-1 ${dark ? 'text-amber-400' : 'text-amber-600'}`}>
                          {t ? `${passengers} seat(s) × ${formatNPR(selectedRoute!.seatPrice)}` : `${passengers} सिट × ${formatNPR(selectedRoute!.seatPrice)}`}
                        </div>
                      )}
                      {serviceType === 'group' && (
                        <div className={`text-xs mt-1 ${dark ? 'text-amber-400' : 'text-amber-600'}`}>
                          {t ? '10% group discount applied' : '१०% समूह छूट लागू'}
                        </div>
                      )}
                    </div>
                    <div className="text-5xl">🎉</div>
                  </div>
                </div>
              )}

              {/* Generate bill button */}
              <div className="sm:col-span-2">
                <button
                  onClick={handleGenerateBill}
                  disabled={!bookRoute || !bookDate}
                  className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl text-lg transition-all hover:scale-[1.02] shadow-lg shadow-amber-500/20"
                >
                  {t ? '📋 Generate Booking Bill' : '📋 बुकिङ बिल उत्पन्न गर्नुहोस्'}
                </button>
                <p className={`text-xs text-center mt-3 ${muted}`}>
                  {t ? 'A booking bill will be generated that you can send via WhatsApp for confirmation.' : 'एक बुकिङ बिल उत्पन्न हुनेछ जुन तपाईं पुष्टिको लागि WhatsApp मार्फत पठाउन सक्नुहुन्छ।'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Vehicle Showcase ── */}
      <section id="vehicle" className={`py-20 px-4 ${dark ? 'bg-gray-900' : 'bg-slate-50'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 reveal">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
              {t ? 'Our ' : 'हाम्रो '}<span className="gradient-text">{t ? 'Fleet' : 'सवारी'}</span>
            </h2>
            <p className={`text-lg ${muted}`}>
              {t ? 'Force Hiace 25-Seater — Built for Mountain Roads' : 'फोर्स हाइस २५ सिटर — पहाडी सडकका लागि निर्मित'}
            </p>
          </div>

          <div className={`reveal rounded-3xl overflow-hidden border ${card} grid grid-cols-1 lg:grid-cols-2`}>
            {/* Vehicle image placeholder */}
            <div className="hero-bg min-h-64 lg:min-h-96 flex flex-col items-center justify-center p-12 text-white">
              <div className="text-8xl mb-6">🚐</div>
              <h3 className="text-2xl font-extrabold mb-2">Force Hiace</h3>
              <p className="text-blue-200 text-center text-sm">25-Seater · 4WD · Mountain Ready</p>
              <div className="flex gap-3 mt-6">
                <span className="bg-amber-500/30 border border-amber-500/50 text-amber-300 px-3 py-1 rounded-full text-xs">Surkhet ↔ Jumla</span>
                <span className="bg-amber-500/30 border border-amber-500/50 text-amber-300 px-3 py-1 rounded-full text-xs">All Karnali Routes</span>
              </div>
            </div>

            {/* Amenities */}
            <div className="p-8">
              <h3 className="text-xl font-bold mb-6">
                {t ? '✨ Amenities & Features' : '✨ सुविधाहरू र विशेषताहरू'}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {AMENITIES.map((a) => (
                  <div key={a.label} className={`flex items-center gap-3 p-3 rounded-xl ${dark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                    <span className="text-2xl">{a.icon}</span>
                    <span className="text-sm font-medium">{t ? a.label : a.labelNp}</span>
                  </div>
                ))}
              </div>
              <div className={`mt-6 p-4 rounded-xl border-l-4 border-amber-500 ${dark ? 'bg-gray-800' : 'bg-amber-50'}`}>
                <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t
                    ? '🛡️ All vehicles undergo daily safety inspections and are fully insured for passenger protection on all Karnali mountain routes.'
                    : '🛡️ सबै सवारीसाधनहरू दैनिक सुरक्षा निरीक्षणबाट गुज्रिन्छन् र सबै कर्णाली पहाडी मार्गहरूमा यात्री सुरक्षाको लागि पूर्ण बीमा गरिएको छ।'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Reviews ── */}
      <section id="reviews" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 reveal">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
              {t ? 'What Travelers ' : 'यात्रीहरू के '}<span className="gradient-text">{t ? 'Say' : 'भन्छन्'}</span>
            </h2>
            <p className={`text-lg ${muted} mb-6`}>
              {t ? 'Real experiences from our passengers across Karnali' : 'कर्णालीभरका हाम्रा यात्रीहरूका वास्तविक अनुभवहरू'}
            </p>
            <button
              onClick={() => setShowReviewModal(true)}
              className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors inline-flex items-center gap-2"
            >
              <span>✍️</span>
              {t ? 'Share Your Experience' : 'आफ्नो अनुभव साझा गर्नुहोस्'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {reviews.map((review, i) => (
              <div
                key={i}
                className={`reveal card-hover rounded-2xl p-6 border ${card}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold text-sm">
                      {review.name[0]}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{t ? review.name : review.nameNp}</div>
                      <div className={`text-xs ${muted}`}>📍 {review.location}</div>
                    </div>
                  </div>
                  <StarRating rating={review.rating} />
                </div>
                <p className={`text-sm leading-relaxed ${muted}`}>
                  "{t ? review.text : review.textNp}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className={`py-16 px-4 ${dark ? 'bg-gray-900 border-gray-800' : 'bg-slate-900 text-white'} border-t`}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🚐</span>
                <div>
                  <div className="text-2xl font-extrabold gradient-text">Next Gen Nepal</div>
                  <div className="text-gray-400 text-sm">{t ? 'Karnali Province Transport' : 'कर्णाली प्रदेश यातायात'}</div>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
                {t
                  ? 'Connecting the communities of Karnali Province with safe, reliable, and affordable transport. Your journey is our responsibility.'
                  : 'कर्णाली प्रदेशका समुदायहरूलाई सुरक्षित, भरपर्दो र किफायती यातायातसँग जोड्दै। तपाईंको यात्रा हाम्रो जिम्मेवारी हो।'}
              </p>
              <div className="flex gap-3">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors inline-flex items-center gap-2"
                >
                  📱 WhatsApp
                </a>
                <a
                  href="tel:+9779765369796"
                  className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors inline-flex items-center gap-2"
                >
                  📞 {t ? 'Call Us' : 'फोन गर्नुहोस्'}
                </a>
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h4 className="text-white font-bold mb-4">{t ? 'Quick Links' : 'द्रुत लिङ्कहरू'}</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                {[
                  ['#hero', t ? 'Home' : 'गृहपृष्ठ'],
                  ['#routes', t ? 'Routes & Pricing' : 'मार्ग र मूल्य'],
                  ['#booking', t ? 'Book Now' : 'बुक गर्नुहोस्'],
                  ['#vehicle', t ? 'Our Fleet' : 'हाम्रो सवारी'],
                  ['#reviews', t ? 'Reviews' : 'समीक्षाहरू'],
                ].map(([href, label]) => (
                  <li key={href}>
                    <a href={href} className="hover:text-amber-400 transition-colors">→ {label}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold mb-4">{t ? 'Contact Info' : 'सम्पर्क जानकारी'}</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex items-start gap-2">
                  <span>📍</span>
                  <span>{t ? 'Surkhet, Karnali Province, Nepal' : 'सुर्खेत, कर्णाली प्रदेश, नेपाल'}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>📞</span>
                  <a href="tel:+9779765369796" className="hover:text-amber-400 transition-colors">+977-9765369796</a>
                </li>
                <li className="flex items-center gap-2">
                  <span>📱</span>
                  <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors">
                    WhatsApp: +977-9765369796
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <span>🕐</span>
                  <span>{t ? '24/7 Available' : '२४/७ उपलब्ध'}</span>
                </li>
              </ul>

              {/* Social links */}
              <div className="mt-4 flex gap-2">
                {['📘', '📸', '▶️'].map((icon, i) => (
                  <button
                    key={i}
                    className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-sm transition-colors"
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Routes footer */}
          <div className={`border-t ${dark ? 'border-gray-800' : 'border-gray-700'} pt-8 mb-8`}>
            <h4 className="text-white font-semibold mb-4 text-sm">{t ? 'Our Routes' : 'हाम्रा मार्गहरू'}</h4>
            <div className="flex flex-wrap gap-2">
              {ROUTES_DATA.map((r) => (
                <span key={r.id} className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-xs">
                  {t ? `${r.from} ↔ ${r.to}` : `${r.fromNp} ↔ ${r.toNp}`}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom bar */}
          <div className={`border-t ${dark ? 'border-gray-800' : 'border-gray-700'} pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-gray-500 text-xs`}>
            <span>© 2025 Next Gen Nepal. {t ? 'All rights reserved.' : 'सर्वाधिकार सुरक्षित।'}</span>
            <span>{t ? 'Proudly serving Karnali Province 🏔️' : 'गर्वका साथ कर्णाली प्रदेशसेवा गर्दै 🏔️'}</span>
          </div>
        </div>
      </footer>

      {/* ── Floating Action Buttons ── */}
      <div className="fixed bottom-6 right-4 z-50 flex flex-col items-end gap-3">
        {/* Scroll to top */}
        {showScrollTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`w-11 h-11 rounded-full shadow-lg flex items-center justify-center text-lg font-bold transition-all hover:scale-110 ${dark ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-white hover:bg-gray-100 text-gray-700 border border-gray-200'}`}
          >
            ↑
          </button>
        )}

        {/* Call button */}
        <a
          href="tel:+9779765369796"
          className="w-12 h-12 bg-blue-500 hover:bg-blue-600 rounded-full shadow-lg flex items-center justify-center text-xl text-white transition-all hover:scale-110"
          title={t ? 'Call Us' : 'फोन गर्नुहोस्'}
        >
          📞
        </a>

        {/* WhatsApp button */}
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello! I would like to book a ride with Next Gen Nepal.')}`}
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 bg-green-500 rounded-full shadow-xl flex items-center justify-center text-2xl text-white pulse-whatsapp transition-all hover:scale-110"
          title="WhatsApp"
        >
          💬
        </a>
      </div>

      {/* ── Modals ── */}
      {bill && (
        <BillModal
          bill={bill}
          onClose={() => setBill(null)}
          dark={dark}
          lang={lang}
        />
      )}
      {showReviewModal && (
        <ReviewModal
          onClose={() => setShowReviewModal(false)}
          onSubmit={(r) => setReviews((prev) => [r, ...prev])}
          dark={dark}
          lang={lang}
        />
      )}
    </div>
  )
}
