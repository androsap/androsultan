import gsap from 'gsap'

// Menu header berubah menjadi tombol bulat saat halaman discroll.
export function initMenu(lenis) {
  const root = document.documentElement
  const button = document.querySelector('.menu-button')
  const menu = document.querySelector('.menu')
  const behind = document.querySelectorAll('.skip, .header, main, .footer')
  let open = false

  const onScroll = () => document.body.classList.toggle('scrolled', scrollY > 80)

  function setOpen(next, restoreFocus = false) {
    if (open === next) return
    open = next
    document.body.classList.toggle('menu-open', open)
    button.setAttribute('aria-expanded', String(open))
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
    menu.inert = !open
    // Panel hanya boleh discroll sendiri kalau isinya memang tidak muat.
    menu.toggleAttribute('data-lenis-prevent', menu.scrollHeight > menu.clientHeight)
    behind.forEach((el) => (el.inert = open))
    if (lenis) open ? lenis.stop() : lenis.start()
    else root.style.overflow = open ? 'hidden' : ''
    if (restoreFocus) button.focus({ preventScroll: true })
  }

  addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  button.addEventListener('click', () => setOpen(!open))
  document.querySelector('.menu-backdrop').addEventListener('click', () => setOpen(false))
  menu.addEventListener('click', (e) => e.target.closest('a') && setOpen(false))
  addEventListener('keydown', (e) => e.key === 'Escape' && open && setOpen(false, true))
  addEventListener('popstate', () => setOpen(false))

  // Tombol sedikit tertarik ke arah kursor.
  gsap.matchMedia().add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const x = gsap.quickTo(button, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.45)' })
    const y = gsap.quickTo(button, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.45)' })
    const move = (e) => {
      const b = button.getBoundingClientRect()
      x((e.clientX - b.x - b.width / 2) * 0.35)
      y((e.clientY - b.y - b.height / 2) * 0.35)
    }
    const leave = () => { x(0); y(0) }
    button.addEventListener('pointermove', move)
    button.addEventListener('pointerleave', leave)
    return () => {
      button.removeEventListener('pointermove', move)
      button.removeEventListener('pointerleave', leave)
    }
  })
}
