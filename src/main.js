import '@fontsource-variable/bricolage-grotesque'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { getPage, shell } from './pages.js'
import { initEffects } from './effects.js'
import { initForm } from './form.js'
import { initMenu } from './menu.js'

document.querySelector('#app').innerHTML = shell
const main = document.querySelector('main')
const columns = document.querySelectorAll('.shutter i')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

// GSAP membaca translateY dari CSS sebagai piksel; nolkan supaya hanya yPercent yang dipakai.
gsap.set(columns, { y: 0, yPercent: 101 })

let lenis
if (!reduced.matches) {
  lenis = new Lenis()
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
}

initMenu(lenis)

let cleanup
let current = location.pathname
let busy = false
const positions = new Map() // posisi scroll per halaman, untuk tombol kembali
history.scrollRestoration = 'manual'

function render(scrollY = 0) {
  cleanup?.()
  current = location.pathname
  const page = getPage(current)
  document.title = page.title
  main.innerHTML = page.html
  document.querySelectorAll('.header nav a, .menu nav a').forEach((a) => {
    const href = a.getAttribute('href')
    if (current === href || current.startsWith(`${href}/`)) a.setAttribute('aria-current', 'page')
    else a.removeAttribute('aria-current')
  })
  scrollTo(0, scrollY)
  lenis?.resize()
  lenis?.scrollTo(scrollY, { immediate: true, force: true })
  cleanup = initEffects(main, page.theme)
  const form = main.querySelector('.form')
  if (form) initForm(form)
  ScrollTrigger.refresh()
}

// Empat bilah warna menutup layar, isi diganti, lalu bilah terbuka lagi.
async function go(scrollY = 0) {
  if (busy) return
  busy = true
  if (!reduced.matches) {
    await gsap.fromTo(columns, { yPercent: 101 }, { yPercent: 0, duration: 0.5, stagger: 0.06, ease: 'power3.inOut' })
  }
  render(scrollY)
  main.focus({ preventScroll: true })
  if (!reduced.matches) {
    await gsap.to(columns, { yPercent: -101, duration: 0.55, stagger: 0.06, ease: 'power3.inOut' })
  }
  busy = false
  // Alamat bisa berubah lagi selama transisi (tombol kembali ditekan cepat).
  if (location.pathname !== current) go(positions.get(location.pathname))
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('a')
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  if (a.target || a.origin !== location.origin || a.getAttribute('href').startsWith('#')) return
  e.preventDefault()
  if (busy || a.pathname === location.pathname) return
  positions.set(current, scrollY)
  history.pushState(null, '', a.href)
  go()
})
addEventListener('popstate', () => {
  if (busy || location.pathname === current) return
  positions.set(current, scrollY)
  go(positions.get(location.pathname))
})

render()
document.fonts.ready.then(() => ScrollTrigger.refresh())
