const messages = {
  name: 'Please enter your name.',
  email: 'Please enter a valid email address, such as name@example.com.',
  message: 'Please enter your message.',
}

export function initForm(form) {
  const status = form.querySelector('.status')
  const button = form.querySelector('button')
  const fields = Object.keys(messages).map((key) => form.elements.namedItem(key))

  const setError = (input, text) => {
    form.querySelector(`#${input.id}-error`).textContent = text
    input.setAttribute('aria-invalid', String(Boolean(text)))
  }
  fields.forEach((input) => input.addEventListener('input', () => setError(input, '')))

  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    if (button.disabled) return
    const bad = fields.filter((input) => {
      const invalid = !input.value.trim() || !input.checkValidity()
      setError(input, invalid ? messages[input.name] : '')
      return invalid
    })
    if (bad.length) return bad[0].focus()

    button.disabled = true
    status.textContent = 'Sending…'
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      if (res.status === 429) {
        status.textContent = 'Too many messages in a short time. Please try again in 10 minutes.'
        return
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      form.reset()
      status.textContent = 'Message sent. Thank you! I will reply by email.'
    } catch {
      status.textContent = 'Your message was not sent. Please try again or email me directly.'
    } finally {
      button.disabled = false
    }
  })
}
