import { content as c } from './content.js'
import { motif } from './motifs.js'

export const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`)
const name = `${c.firstName} ${c.lastName}`
const marqueeSet = `<span class="marquee-set">${c.marquee
  .map((text) => `<span>${esc(text)}</span><span>–</span>`).join('')}</span>`
const visual = (p) => (p.image ? `<img src="${esc(p.image)}" alt="" />` : motif(p.motif))
const tel = `tel:${c.phone.replace(/[^+\d]/g, '')}`
const external = 'target="_blank" rel="noopener"'

const projectList = (projects) => `
  <ul class="projects">${projects.map((p) => `
    <li><a class="project" href="/work/${esc(p.slug)}">
      <div class="thumb" style="background:${esc(p.color)}">${visual(p)}</div>
      <h3>${esc(p.title)}</h3><span>${esc(p.type)}</span><span>${esc(p.year)}</span>
    </a></li>`).join('')}</ul>
  <div class="preview" aria-hidden="true">${projects
    .map((p) => `<div style="background:${esc(p.color)}">${visual(p)}</div>`).join('')}</div>`

const skills = (theme) => `
  <section class="skills" ${theme}>
    <h2>What I do</h2>
    <ul>${c.skills.map((s) => `<li><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ul>
  </section>`

const portrait = `<div class="portrait"><img src="${esc(c.photo)}" alt="Portrait of ${esc(name)}" /></div>`

const home = () => ({
  title: name,
  theme: 'white',
  html: `
    <section class="hero">
      <div class="hero-text">
        <h1><span class="sr-only">${esc(name)}, </span>${esc(c.role)}</h1>
        <p>${esc(c.intro)}</p>
      </div>
      <img class="hero-photo" src="${esc(c.heroPhoto)}" width="1300" height="1610" alt="Portrait of ${esc(name)}" />
      <p class="sr-only">${esc(c.marquee.join('. '))}</p>
      <div class="marquee" aria-hidden="true"><div class="marquee-track">${marqueeSet.repeat(2)}</div></div>
    </section>
    <section class="intro">
      <p class="statement">${esc(c.about)}</p>
      <div class="intro-row">
        <a class="button" href="/about" data-magnetic><span>About me</span></a>
        <p>${esc(c.aboutShort)}</p>
      </div>
    </section>
    <section class="work" data-theme="dark">
      <h2>Recent work</h2>
      ${projectList(c.projects.slice(0, 5))}
      <a class="button more centered" href="/work" data-magnetic><span>View all ${c.projects.length} projects</span></a>
    </section>
    <section class="contact" data-theme="accent">
      <h2><img class="avatar" src="${esc(c.avatar)}" width="400" height="400" alt="" />${esc(c.contactTitle)}</h2>
      <svg class="string" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60Q500 60 1000 60" /></svg>
      <div class="contact-links">
        <a class="button outline" href="mailto:${esc(c.email)}" data-magnetic><span>${esc(c.email)}</span></a>
        <a class="button outline" href="${esc(tel)}" data-magnetic><span>${esc(c.phone)}</span></a>
        <a class="button touch" href="/contact" data-magnetic><span>Get in touch</span></a>
      </div>
    </section>`,
})

const work = () => ({
  title: `Work | ${name}`,
  theme: 'dark',
  html: `<section class="page"><h1 class="page-title">Work</h1>${projectList(c.projects)}</section>`,
})

const project = (p) => {
  const next = c.projects[(c.projects.indexOf(p) + 1) % c.projects.length]
  return {
    title: `${p.title} | ${name}`,
    theme: 'light',
    html: `
      <article>
        <section class="page project-head">
          <h1 class="page-title">${esc(p.title)}</h1>
          <dl class="facts">
            <div><dt>Client</dt><dd>${esc(p.client)}</dd></div>
            <div><dt>Type</dt><dd>${esc(p.type)}</dd></div>
            <div><dt>Period</dt><dd>${esc(p.period)}</dd></div>
          </dl>
        </section>
        <div class="cover" style="background:${esc(p.color)}">${visual(p)}</div>
        <section class="project-body">
          <p class="statement">${esc(p.text)}</p>
          ${p.url ? `<a class="button more" href="${esc(p.url)}" ${external} data-magnetic><span>Visit website</span></a>` : ''}
        </section>
      </article>
      <a class="next" href="/work/${esc(next.slug)}" data-theme="dark">
        <span>Next project</span><strong>${esc(next.title)}</strong>
      </a>`,
  }
}

const about = () => ({
  title: `About | ${name}`,
  theme: 'light',
  html: `
    <section class="page about-head">
      <div>
        <h1 class="page-title">About</h1>
        <p class="statement">${esc(c.about)}</p>
        <p class="lead">${esc(c.aboutMore)}</p>
      </div>
      ${portrait}
    </section>
    ${c.history.map((g) => `
      <section class="skills history">
        <h2>${esc(g.heading)}</h2>
        <ul>${g.items.map((i) => `<li>
          <div><h3>${esc(i.title)}</h3><p>${esc(i.place)}</p><p>${esc(i.period)}</p></div>
          <p>${esc(i.text)}</p></li>`).join('')}</ul>
      </section>`).join('')}
    ${skills('data-theme="dark"')}`,
})

const field = (id, label, attrs, tag = 'input') => `
  <div class="field">
    <label for="${id}">${label}</label>
    <${tag} id="${id}" name="${id}" required aria-describedby="${id}-error" ${attrs}>${tag === 'textarea' ? '</textarea>' : ''}
    <p class="error" id="${id}-error"></p>
  </div>`

const contact = () => ({
  title: `Contact | ${name}`,
  theme: 'accent',
  html: `
    <section class="page contact-page">
      <div>
        <h1 class="page-title">${esc(c.contactTitle)}</h1>
        <ul class="direct">
          <li><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>
          <li><a href="${esc(tel)}">${esc(c.phone)}</a></li>
          <li>${esc(c.location)}</li>
        </ul>
      </div>
      <form class="form" novalidate>
        ${field('name', 'Name', 'maxlength="100" autocomplete="name"')}
        ${field('email', 'Email', 'type="email" maxlength="200" autocomplete="email"')}
        ${field('message', 'Message', 'rows="5" maxlength="5000"', 'textarea')}
        <div class="trap" aria-hidden="true"><label>Website <input name="website" tabindex="-1" autocomplete="off" /></label></div>
        <button class="button" type="submit" data-magnetic><span>Send a message</span></button>
        <p class="status" role="status"></p>
      </form>
    </section>`,
})

const notFound = () => ({
  title: `Page not found | ${name}`,
  theme: 'accent',
  html: `<section class="page"><h1 class="page-title">This page doesn’t exist.</h1>
    <a class="button" href="/"><span>Back to home</span></a></section>`,
})

export function getPage(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const routes = { '/': home, '/work': work, '/about': about, '/contact': contact }
  if (Object.hasOwn(routes, path)) return routes[path]()
  const found = c.projects.find((p) => path === `/work/${p.slug}`)
  return found ? project(found) : notFound()
}

const creditChars = (text, from = 0) =>
  [...text].map((ch, i) => `<i style="--i:${from + i}">${esc(ch)}</i>`).join('')

export const shell = `
  <a class="skip" href="#main">Skip to content</a>
  <header class="header">
    <a class="credit" href="/" aria-label="Code by ${esc(name)}">
      <svg class="credit-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M15.5 9a4.6 4.6 0 1 0 0 6" /></svg>
      <span class="credit-text" aria-hidden="true" data-first="${esc(c.firstName)}" data-name="${esc(name)}"><span class="credit-slide"><span class="credit-by">Code by </span><span class="credit-name">${creditChars(c.firstName)}<span class="credit-last">${creditChars(` ${c.lastName}`, c.firstName.length)}</span></span></span></span>
    </a>
    <nav aria-label="Main"><a href="/work">Work</a><a href="/about">About</a><a href="/contact">Contact</a></nav>
  </header>
  <div class="menu-toggle">
    <button class="menu-button" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><i></i><i></i></button>
  </div>
  <div class="menu-backdrop"></div>
  <div class="menu" id="menu" inert>
    <nav aria-label="Menu">${[['/', 'Home'], ['/work', 'Work'], ['/about', 'About'], ['/contact', 'Contact']]
      .map(([href, label], i) => `<a href="${href}" style="--i:${i}"><span>${label}</span></a>`).join('')}</nav>
    <ul>${c.socials.map((s) => `<li><a href="${esc(s.url)}" ${external}>${esc(s.label)}</a></li>`).join('')}</ul>
  </div>
  <main id="main" tabindex="-1"></main>
  <footer class="footer">
    <span>© ${new Date().getFullYear()} ${esc(name)}</span>
    <ul>${c.socials.map((s) => `<li><a href="${esc(s.url)}" ${external}>${esc(s.label)}</a></li>`).join('')}</ul>
  </footer>
  <div class="shutter" aria-hidden="true"><i></i><i></i><i></i><i></i></div>`
