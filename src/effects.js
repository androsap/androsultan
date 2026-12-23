import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { esc } from './pages.js'

gsap.registerPlugin(ScrollTrigger)

// Pasang semua efek untuk satu halaman; hasilnya fungsi untuk membersihkannya.
export function initEffects(main, pageTheme) {
  const $ = (q) => main.querySelector(q)
  const $$ = (q) => [...main.querySelectorAll(q)]

  // Warna halaman berganti mengikuti section yang sedang dibaca.
  document.body.dataset.theme = pageTheme
  let previous = pageTheme
  const themes = $$('[data-theme]').map((el) => {
    const before = previous
    previous = el.dataset.theme
    return ScrollTrigger.create({
      trigger: el,
      start: 'top 55%',
      onEnter: () => (document.body.dataset.theme = el.dataset.theme),
      onLeaveBack: () => (document.body.dataset.theme = before),
    })
  })

  const mm = gsap.matchMedia()

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    if ($('.portrait')) {
      gsap.from('.portrait', { clipPath: 'inset(100% 0 0 0)', duration: 1.3, ease: 'expo.out' })
      gsap.to('.portrait img', {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: { trigger: '.portrait', start: 'top top', end: 'bottom top', scrub: true },
      })
    }
    const hero = $('.hero')
    if (hero) {
      gsap.from('.hero-text > *', { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: 'expo.out', clearProps: 'transform,opacity' })
      gsap.from('.hero-photo', { y: 80, opacity: 0, duration: 1.3, ease: 'expo.out' })

      // Teks berjalan: scroll ke bawah bergerak ke kiri, scroll ke atas ke kanan.
      // Arah terakhir dipertahankan, dan lajunya ikut cepat selama discroll.
      const loop = gsap.to('.marquee-track', { xPercent: -50, duration: 26, ease: 'none', repeat: -1 })
      loop.totalTime(26 * 1000) // mulai jauh di depan supaya bisa mundur tanpa mentok di awal
      let speed
      ScrollTrigger.create({
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        onUpdate: (self) => {
          loop.paused(self.progress === 1) // istirahat saat hero tidak terlihat
          const boost = Math.min(Math.abs(self.getVelocity()) / 350, 5)
          speed?.kill()
          speed = gsap.timeline()
            .to(loop, { timeScale: self.direction * (1 + boost), duration: 0.25, ease: 'power2.out' })
            .to(loop, { timeScale: self.direction, duration: 0.9, ease: 'power2.out' })
        },
      })
    }
    if ($('.page-title')) gsap.from('.page-title', { y: 60, opacity: 0, duration: 1, ease: 'expo.out' })
    if ($('.cover')) {
      gsap.fromTo('.cover', { clipPath: 'inset(0 12% round 40px)' }, {
        clipPath: 'inset(0 0% round 0px)',
        ease: 'none',
        scrollTrigger: { trigger: '.cover', start: 'top 90%', end: 'top 15%', scrub: true },
      })
    }
    // Teks menjadi jelas kata demi kata saat discroll.
    const statements = $$('.intro .statement, .project-body .statement').map((el) => {
      const text = el.textContent
      el.innerHTML = text.split(/\s+/).map((w) => `<span>${esc(w)}</span>`).join(' ')
      gsap.from(el.children, {
        opacity: 0.18,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 60%', scrub: true },
      })
      return () => (el.textContent = text)
    })
    return () => statements.forEach((restore) => restore())
  })

  // Interaksi kursor: hanya untuk perangkat dengan mouse.
  mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const abort = new AbortController()
    const on = (el, type, fn) => el.addEventListener(type, fn, { signal: abort.signal })

    // Garis di bagian kontak: tertarik kursor, lalu bergetar kembali lurus.
    const string = $('.string')
    if (string) {
      const path = string.firstElementChild
      const point = { x: 500, y: 60 }
      const draw = () => path.setAttribute('d', `M0 60Q${point.x} ${point.y} 1000 60`)
      on(string, 'pointermove', (e) => {
        const b = string.getBoundingClientRect()
        const x = ((e.clientX - b.x) / b.width) * 1000
        const y = 60 + (((e.clientY - b.y) / b.height) * 120 - 60) * 1.7
        gsap.to(point, { x, y, duration: 0.25, ease: 'power3.out', overwrite: true, onUpdate: draw })
      })
      on(string, 'pointerleave', () =>
        gsap.to(point, { y: 60, duration: 1.4, ease: 'elastic.out(1.2, 0.18)', overwrite: true, onUpdate: draw }))
    }

    $$('[data-magnetic]').forEach((el) => {
      const x = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.45)' })
      const y = gsap.quickTo(el, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.45)' })
      on(el, 'pointermove', (e) => {
        const b = el.getBoundingClientRect()
        x((e.clientX - b.x - b.width / 2) * 0.35)
        y((e.clientY - b.y - b.height / 2) * 0.35)
      })
      on(el, 'pointerleave', () => { x(0); y(0) })
    })

    // Preview proyek mengikuti kursor dan sedikit miring sesuai arah gerak.
    const list = $('.projects')
    if (list) {
      const preview = $('.preview')
      const panels = [...preview.children]
      const px = gsap.quickTo(preview, 'x', { duration: 0.6, ease: 'power3' })
      const py = gsap.quickTo(preview, 'y', { duration: 0.6, ease: 'power3' })
      const tilt = gsap.quickTo(preview, 'rotation', { duration: 0.6, ease: 'power3' })
      const settle = gsap.delayedCall(0.12, () => tilt(0)).pause()
      const wide = matchMedia('(min-width: 761px)')
      on(list, 'pointerenter', (e) => {
        if (!wide.matches) return
        px(e.clientX, e.clientX)
        py(e.clientY, e.clientY)
        gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.3, overwrite: 'auto' })
      })
      on(list, 'pointermove', (e) => {
        px(e.clientX)
        py(e.clientY)
        tilt(gsap.utils.clamp(-12, 12, e.movementX * 0.8))
        settle.restart(true)
      })
      on(list, 'pointerleave', () => gsap.to(preview, { autoAlpha: 0, scale: 0.85, duration: 0.3, overwrite: 'auto' }))
      list.querySelectorAll('.project').forEach((row, i) =>
        on(row, 'pointerenter', () => panels.forEach((p, j) => p.classList.toggle('active', i === j))),
      )
    }
    return () => abort.abort()
  })

  return () => {
    mm.revert()
    themes.forEach((t) => t.kill())
  }
}
