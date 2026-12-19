import { Filesystem, Directory } from '@capacitor/filesystem'
import { Share } from '@capacitor/share'
import { native, escapeHtml } from './platform.js'
import { fmt, status, hash } from '../shared/core.mjs'

export function buildTenancyDossierHtml(flat, me) {
  const tp = flat.tenantProfile || {}
  const meObj = (flat.people || []).find((p) => p.id === me)
  const ct = flat.councilTax || {}
  const dep = flat.deposit || {}
  const rent = flat.rent || {}
  const instalments = rent.instalments || []
  const totalScheduled = instalments.reduce((a, x) => a + (x.amountPence || 0), 0)
  const totalPaid = instalments.filter((x) => x.status === 'paid').reduce((a, x) => a + (x.amountPence || 0), 0)
  const docs = flat.documents || []
  const meters = flat.meters || []
  const cases = (flat.threads || []).filter((t) => ['repair', 'dispute', 'bill'].includes(t.kind))
  const contract = (flat.contracts || [])[0]
  const generatedIso = new Date().toISOString()

  const manifestPayload = JSON.stringify({
    residence: flat.name,
    unit: flat.flatUnit,
    postcode: flat.postcode,
    generatedIso,
    documents: docs.map((d) => ({ title: d.title, sha256: d.sha256, verified: d.verified !== false })),
    meters: meters.map((m) => ({ utility: m.utility, reading: m.reading, hash: m.hash })),
    cases: cases.map((c) => ({ kind: c.kind, title: c.title, head: c.events?.at(-1)?.hash || '' })),
  })
  const dossierDigest = hash(manifestPayload)

  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Flatloop Tenancy &amp; ADR Evidence Dossier • ${escapeHtml(flat.flatUnit || flat.name)}</title>
<style>
  :root { color-scheme: light; }
  body { font: 14px/1.55 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #0f172a; margin: 0; padding: 28px; background: #ffffff; max-width: 900px; margin-inline: auto; }
  header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #3730a3; padding-bottom: 16px; margin-bottom: 22px; gap: 16px; }
  .brand { font-size: 12px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: #3730a3; }
  h1 { margin: 4px 0 4px; font-size: 22px; }
  h2 { margin: 22px 0 10px; font-size: 15px; text-transform: uppercase; letter-spacing: .05em; color: #3730a3; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; }
  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 20px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px 16px; }
  .kv strong { display: block; font-size: 11px; text-transform: uppercase; color: #64748b; }
  table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 13px; }
  th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid #e2e8f0; vertical-align: top; }
  th { background: #f1f5f9; font-size: 11.5px; text-transform: uppercase; color: #475569; }
  .badge { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; background: #e0e7ff; color: #3730a3; }
  .badge.warn { background: #fee2e2; color: #b91c1c; }
  .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; word-break: break-all; color: #334155; }
  .docCard { border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px 14px; margin-bottom: 10px; break-inside: avoid; }
  .docCard img { max-width: 100%; max-height: 260px; border-radius: 8px; margin-top: 8px; border: 1px solid #cbd5e1; }
  .printBar { display: flex; gap: 10px; margin-bottom: 18px; }
  .printBar button { background: #3730a3; color: #fff; border: 0; border-radius: 10px; padding: 10px 16px; font-weight: 700; cursor: pointer; }
  footer { margin-top: 28px; padding-top: 14px; border-top: 1px solid #cbd5e1; font-size: 12px; color: #475569; }
  @media print { .printBar { display: none; } body { padding: 0; } }
</style>
</head>
<body>
<div class="printBar">
  <button type="button" onclick="window.print()">Print / Save as PDF</button>
</div>
<header>
  <div>
    <div class="brand">Flatloop • Formal UK Tenancy &amp; ADR Evidence Dossier</div>
    <h1>${escapeHtml(flat.name || 'Student Residence')} — ${escapeHtml(flat.flatUnit || '')}</h1>
    <div>${escapeHtml([flat.building, flat.cluster, flat.postcode].filter(Boolean).join(' • '))}</div>
  </div>
  <div style="text-align:right">
    <div class="badge">SHA-256 Sealed</div>
    <div class="mono" style="margin-top:6px">Generated: ${escapeHtml(generatedIso)}</div>
    <div class="mono">Dossier Digest: ${escapeHtml(dossierDigest.slice(0, 24))}…</div>
  </div>
</header>

<h2>1. Tenancy &amp; Management Summary</h2>
<div class="grid">
  <div class="kv"><strong>Tenant</strong>${escapeHtml(tp.tenantName || meObj?.name || 'Resident')}${tp.tenantEmail ? '<br/>' + escapeHtml(tp.tenantEmail) : ''}${tp.tenantPhone ? '<br/>' + escapeHtml(tp.tenantPhone) : ''}</div>
  <div class="kv"><strong>Landlord &amp; Letting Agent</strong>${escapeHtml(tp.landlordName || 'As per signed AST')}<br/>${escapeHtml(flat.providerName || '')}${tp.agentAddress ? '<br/>' + escapeHtml(tp.agentAddress) : ''}</div>
  <div class="kv"><strong>Tenancy Term &amp; Billing</strong>${escapeHtml((flat.tenancyStart || '—') + ' to ' + (flat.tenancyEnd || '—'))}<br/>${flat.billsIncluded ? 'All-inclusive fixed rent (utilities &amp; internet included)' : 'Separate utility &amp; water bills'}</div>
  <div class="kv"><strong>Deposit Protection (Housing Act 2004)</strong>${dep.amount ? fmt(dep.amount) : '—'} • ${escapeHtml(dep.scheme || 'Scheme')} (${escapeHtml(dep.certificateId || 'Pending ref')})<br/>Paid: ${escapeHtml(dep.paidDate || '—')} • Status: ${escapeHtml((dep.status || 'protected').toUpperCase())}</div>
</div>

<h2>2. Rent &amp; Instalment Schedule Ledger</h2>
<p>Base Rent: <strong>${rent.amount ? fmt(rent.amount) : '—'}</strong> (${escapeHtml(rent.frequency || 'monthly')}) • Total Scheduled: <strong>${fmt(totalScheduled)}</strong> • Marked Paid: <strong>${fmt(totalPaid)}</strong> • Remaining: <strong>${fmt(Math.max(0, totalScheduled - totalPaid))}</strong></p>
${
  instalments.length
    ? `<table><thead><tr><th>Charge Date</th><th>Amount</th><th>Status</th><th>Notes</th></tr></thead><tbody>` +
      instalments
        .map(
          (i) =>
            `<tr><td>${escapeHtml(i.chargeDate)}</td><td><strong>${fmt(i.amountPence)}</strong></td><td><span class="badge ${i.status === 'paid' ? '' : 'warn'}">${i.status === 'paid' ? 'PAID' : 'DUE'}</span></td><td>${escapeHtml(i.note || '')}</td></tr>`,
        )
        .join('') +
      `</tbody></table>`
    : '<p>No instalment ledger rows recorded.</p>'
}

<h2>3. Council Tax Class N Exemption Status</h2>
<div class="grid">
  <div class="kv"><strong>Registered Billing Authority</strong>${escapeHtml(ct.councilName || 'Not set')}</div>
  <div class="kv"><strong>Student Exemption Reference</strong>${escapeHtml(ct.studentRef || 'Pending')} • Status: ${escapeHtml((ct.status || 'gathering_docs').replace(/_/g, ' '))}</div>
  <div class="kv"><strong>University &amp; Course End</strong>${escapeHtml(ct.university || '—')} • Ends ${escapeHtml(ct.courseEnd || '—')}</div>
  <div class="kv"><strong>Annual Renewal Due</strong>${escapeHtml(ct.renewalDate || '—')}</div>
</div>

${
  contract
    ? `<h2>4. Contract Audit &amp; Statutory Red Flags</h2>
       <p><strong>${escapeHtml(contract.title)}</strong> • Compliance Score: <strong>${contract.score}/100</strong></p>
       <ul>${(contract.redFlags || [])
         .map((f) => `<li><strong>${escapeHtml(f.title)}:</strong> ${escapeHtml(f.detail)}</li>`)
         .join('')}</ul>`
    : ''
}

<h2>5. Maintenance, Repairs, Bills &amp; Disputes Timeline</h2>
${
  cases.length
    ? `<table><thead><tr><th>Type</th><th>Title</th><th>Status</th><th>Events</th><th>Latest Chain Hash</th></tr></thead><tbody>` +
      cases
        .map(
          (c) =>
            `<tr><td>${escapeHtml(c.kind.toUpperCase())}</td><td><strong>${escapeHtml(c.title)}</strong></td><td>${escapeHtml(status[c.state] || c.state || 'Open')}</td><td>${c.events?.length || 0}</td><td class="mono">${escapeHtml((c.events?.at(-1)?.hash || '').slice(0, 18))}…</td></tr>`,
        )
        .join('') +
      `</tbody></table>`
    : '<p>No cases recorded.</p>'
}

<h2>6. Verified /documents Vault &amp; Photographic / Live Walkthrough Evidence (${docs.length})</h2>
${docs
  .map(
    (d) => `<div class="docCard">
      <div style="display:flex;justify-content:space-between;gap:8px;align-items:center">
        <strong>${escapeHtml(d.title)}</strong>
        <span class="badge ${d.verified === false ? 'warn' : ''}">${d.verified === false ? 'ACTION NEEDED' : 'VERIFIED'}</span>
      </div>
      <div style="font-size:12.5px;color:#475569;margin-top:4px">${escapeHtml(d.category.toUpperCase())} • Target: ${escapeHtml(d.target || 'Vault')}${d.amountPence ? ' • ' + fmt(d.amountPence) : ''}</div>
      ${d.notes ? `<div style="margin-top:4px">${escapeHtml(d.notes)}</div>` : ''}
      <div class="mono" style="margin-top:4px">File: ${escapeHtml(d.fileName || 'record')} • SHA-256: ${escapeHtml(d.sha256 || '')}</div>
      ${d.photo ? `<img src="${d.photo}" alt="${escapeHtml(d.title)}" />` : ''}
    </div>`,
  )
  .join('')}

<footer>
  <strong>Verification Note:</strong> This dossier was generated locally by Flatloop. Every SHA-256 digest binds the listed evidence entry at creation time. Full Dossier Manifest SHA-256: <span class="mono">${escapeHtml(dossierDigest)}</span>. Retain original files and PDFs alongside this summary when submitting to MyDeposits ADR, DPS, TDS, or your local council.
</footer>
</body>
</html>`
}

export async function exportTenancyDossier(flat, me) {
  const html = buildTenancyDossierHtml(flat, me)
  const fileName = `Flatloop-ADR-Dossier-${(flat.flatUnit || 'Tenancy').replace(/[^a-zA-Z0-9_-]/g, '')}-${new Date().toISOString().slice(0, 10)}.html`
  if (native) {
    const bytes = new TextEncoder().encode(html)
    let bin = ''
    for (let i = 0; i < bytes.length; i += 16384) bin += String.fromCharCode(...bytes.subarray(i, i + 16384))
    const { uri } = await Filesystem.writeFile({
      path: fileName,
      data: btoa(bin),
      directory: Directory.Cache,
    })
    await Share.share({
      title: 'Flatloop Tenancy & ADR Evidence Dossier',
      text: 'Formal Flatloop UK Tenancy & Evidence Dossier (open in Safari or tap Print → Save as PDF).',
      files: [uri],
    })
    return fileName
  }
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const win = window.open(url, '_blank', 'noopener')
  if (!win) {
    const a = document.createElement('a')
    a.href = url
    a.download = fileName
    document.body.appendChild(a)
    a.click()
    a.remove()
  }
  setTimeout(() => URL.revokeObjectURL(url), 60000)
  return fileName
}
