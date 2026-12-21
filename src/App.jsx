import { useEffect, useRef, useState } from 'react'
import Masthead from './components/Masthead.jsx'
import OrderPanel from './components/OrderPanel.jsx'
import PackPicker from './components/PackPicker.jsx'
import StickyBar from './components/StickyBar.jsx'
import { useOrderForm } from './lib/useOrderForm.js'

const INSTAGRAM = 'https://www.instagram.com/magigoutalgerie/'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function focusField(name) {
  const el = (name === 'pack' && document.querySelector('input[name="pack"]:checked')) || document.getElementById(`f-${name}`)
  if (!el) return
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' })
  el.focus({ preventScroll: true })
}

export default function App() {
  const form = useOrderForm()
  const orderRef = useRef(null)
  const [orderInView, setOrderInView] = useState(false)

  useEffect(() => {
    const el = orderRef.current
    if (!el || !('IntersectionObserver' in window)) return undefined
    const io = new IntersectionObserver(([entry]) => setOrderInView(entry.isIntersecting), {
      rootMargin: '0px 0px -25% 0px',
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    const { firstError } = await form.submit()
    if (firstError) focusField(firstError)
  }

  function startOver(keepPack) {
    form.reset(keepPack)
    requestAnimationFrame(() => focusField('pack'))
  }

  function goToOrder() {
    const firstEmpty = ['nom', 'telephone', 'wilaya', 'adresse'].find((k) => !form.values[k]) || 'nom'
    focusField(firstEmpty)
  }

  return (
    <>
      <Masthead />
      <main className="page">
        <PackPicker choice={form.values.pack} onChoose={(id) => form.update('pack', id)} />
        <OrderPanel ref={orderRef} form={form} onSubmit={handleSubmit} onStartOver={startOver} />
      </main>
      <footer className="foot">
        <p className="foot__slogan">ماجيقو.. سر بنة زمان</p>
        <p>
          تابعنا على إنستغرام{' '}
          <a href={INSTAGRAM} target="_blank" rel="noopener" dir="ltr">
            @magigoutalgerie
          </a>
        </p>
      </footer>
      <StickyBar
        visible={!!form.pack && !orderInView && form.status.state !== 'sent'}
        pack={form.pack}
        onOrder={goToOrder}
      />
    </>
  )
}
