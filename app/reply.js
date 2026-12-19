const key = location.hash.slice(1)
history.replaceState(null, '', location.pathname)
const get = (id) => document.getElementById(id),
  form = get('update'),
  msg = get('status')
const labels = {
  response: 'Complaint response',
  acknowledged: 'Report acknowledged',
  booked: 'Visit scheduled',
  claimed: 'Work completed • resident to check',
}
async function post(path, data = {}) {
  const r = await fetch('/api/reply/' + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ key, ...data }),
    credentials: 'omit',
    redirect: 'error',
  })
  const result = await r.json()
  if (!r.ok) throw Error(result.error || 'Could not record this response.')
  return result
}
post('options')
  .then(({ options }) => {
    for (const name of options) get('next').add(new Option(labels[name], name))
    msg.textContent =
      'Use this link once. Your entry will be labelled as a reply from the link holder. If you did not expect this request, close the page.'
    form.hidden = false
  })
  .catch((err) => (msg.textContent = err.message))
form.addEventListener('submit', async (ev) => {
  ev.preventDefault()
  const btn = form.querySelector('button')
  btn.disabled = true
  try {
    await post('submit', { next: get('next').value, text: get('text').value })
    form.hidden = true
    msg.textContent = 'Update recorded. The resident can review it in Flatloop. You can close this page.'
  } catch (err) {
    msg.textContent = err.message
    btn.disabled = false
  }
})
