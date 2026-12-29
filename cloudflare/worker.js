/**
 * Cloudflare Worker — Security Header Injector
 * savianu.it  (GitHub Pages origin)
 *
 * Deploy:  cd cloudflare && npx wrangler deploy
 * Preview: cd cloudflare && npx wrangler dev
 *
 * This worker:
 *  1. Passes every request through to the GitHub Pages origin unchanged.
 *  2. Adds hardened security headers to every HTML response.
 *  3. Leaves non-HTML assets (CSS/JS/images/fonts) untouched.
 */

// ── Security header values ────────────────────────────────────────────────────

const SECURITY_HEADERS = {
  // Prevent MIME-type sniffing
  'X-Content-Type-Options': 'nosniff',

  // Block framing from external origins (no iframes needed on this site)
  'X-Frame-Options': 'DENY',

  // Force HTTPS for 1 year, include subdomains, eligible for preload list
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',

  // Only send origin (no path/query) on cross-origin navigations
  'Referrer-Policy': 'strict-origin-when-cross-origin',

  // Disable features that a medical info site should never need
  'Permissions-Policy': [
    'camera=()',
    'microphone=()',
    'geolocation=()',
    'payment=()',
    'usb=()',
    'interest-cohort=()',    // opt out of FLoC/Topics
    'screen-wake-lock=()',
    'serial=()',
  ].join(', '),

  // Content Security Policy
  // Notes:
  //  • 'unsafe-inline' for scripts/styles is required because the site uses
  //    inline <script> blocks and inline style attributes without a build step.
  //    Once a build step is added, replace with nonces or hashes.
  //  • fonts.googleapis.com / fonts.gstatic.com: RIMOSSI (2026-11-24).
  //    Le ultime due pagine che importavano Google Fonts (ssn/bengalese.html,
  //    ssn/urdu.html) ora caricano Noto Sans Bengali / Noto Nastaliq Urdu da
  //    /assets/fonts/script-fonts.css: nessuna richiesta a terzi, nessun
  //    trasferimento dell'IP del visitatore verso Google (GDPR), e il testo
  //    nella lingua madre del paziente funziona anche offline.
  //  • cdnjs.cloudflare.com: RUAP/gestoreturni CSS (all.min.css) + font files + JS (jsPDF, html2canvas, xlsx)
  //  • cdn.jsdelivr.net: chart.js on malattia/guida/scudo pages
  //  • unpkg.com: react/react-dom/babel on calcolatore-ferie pages
  //  • cdn.sheetjs.com: xlsx on calcolatore-ferie
  //  • calendar.google.com: private-practice booking button (script/style-src)
  'Content-Security-Policy': [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://calendar.google.com https://cdnjs.cloudflare.com https://cdn.jsdelivr.net https://unpkg.com https://cdn.sheetjs.com",
      "style-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com https://calendar.google.com",
      "font-src 'self' https://cdnjs.cloudflare.com",
      "img-src 'self' data: https://savianu.it https://www.gstatic.com",
      "connect-src 'self'",
      "frame-src https://calendar.google.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "upgrade-insecure-requests",
    ].join('; '),
};

// Versione neutra e non brandizzata (pagina condivisa coi colleghi, in /neutro/):
// il file è pubblicato così com'è e carica Tailwind CDN (JIT a runtime), Chart.js
// e Google Fonts. Serve quindi una CSP dedicata e più permissiva, applicata SOLO
// a questi path: la CSP del sito resta invariata altrove.
const NEUTRAL_CSP = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.tailwindcss.com https://cdn.jsdelivr.net https://cdnjs.cloudflare.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com",
    "font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com",
    "img-src 'self' data: https://savianu.it https://www.gstatic.com",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "upgrade-insecure-requests",
  ].join('; ');

// ── Legacy path redirects (pre-merge URLs -> new structure) ─────────────────
// Same map as cloudflare/redirect-worker.js (spec §10), except /malattia.html
// which was the patient guide on this domain -> ssn/cert-malattia.html.

// Vecchi URL dei documenti scaricabili: i PDF non stanno più nel repository ma
// su Google Drive, quindi senza questo map i link vecchi prenderebbero il 404 di
// GitHub Pages. Modulo generato da tools/gen-pdf-redirects.mjs (fonte:
// pdf-drive-map.json) — non modificarlo a mano.
import { PDF_REDIRECTS } from './pdf-redirects.mjs';

const LEGACY_REDIRECTS = {
  '/faq.html': '/ssn/faq.html',
  '/malattia.html': '/ssn/cert-malattia.html',
  '/esenzioni.html': '/ssn/esenzioni.html',
  '/impegnative.html': '/ssn/impegnative.html',
  '/cert-malattia.html': '/ssn/cert-malattia.html',
  '/visite-private.html': '/privati/',
  '/colleghi.html': '/colleghi/',
  '/guida_interattiva_mmg.html': '/colleghi/',
  // Pagine rimosse dal sito: 301 sulla sezione Colleghi invece del 404.
  '/lo_scudo_del_medico.html': '/colleghi/',
  '/calcolatore-ferie.html': '/colleghi/',
  '/calcolatoreferiegemini.html': '/colleghi/',
  '/certificato-invalidita-civile.html': '/privati/certificato-invalidita-civile.html',
  '/faq-riforma.html': '/privati/faq-riforma.html',
  '/protocollo-certificati-inps.html': '/colleghi/protocollo-certificati-inps.html',
  // Pagine "vibecoded" rimosse il 2026-11-04 (301, non 404: erano indicizzate).
  '/colleghi/guida-interattiva-mmg.html': '/colleghi/',
  // Le due copie della pagina "malattia" (rimosse il 2026-11-04) sono state
  // ricostruite come guida unica su chi deve rilasciare il certificato.
  '/ssn/malattia.html': '/ssn/certificato-malattia-chi-deve-farlo.html',
  '/colleghi/malattia.html': '/ssn/certificato-malattia-chi-deve-farlo.html',
  '/installazione.html': '/colleghi/',
  '/xsegretarie.html': '/colleghi/',
  // Percorsi legacy che il merge di zona da dottemanuelsavianu.it reindirizza
  // qui a percorso invariato (il worker del dominio legacy viene scavalcato
  // dalla regola di forwarding di zona: il suo map non viene mai valutato).
  '/RUAP/': '/colleghi/RUAP/',
  '/gestoreturni/': '/colleghi/gestoreturni/gestoreturni.html',
  '/ferie.html': '/ssn/',
  '/salutementale.html': '/ssn/salutementale.html',
  '/vivisano.html': '/ssn/vivisano.html',
  '/bengalese.html': '/ssn/bengalese.html',
  '/urdu.html': '/ssn/urdu.html',
};

// Cross-origin redirects (subdomain/external targets) — handled separately
// because url.pathname cannot hold an absolute URL.
// /prenota: short booking link. After the dottemanuelsavianu.it -> savianu.it
// zone-level merge, dottemanuelsavianu.it/prenota 301s here (path preserved).
const EXTERNAL_REDIRECTS = {
  '/prenota': 'https://prenota.savianu.it/',
};

// ── Inquiry form endpoint (/api/intl-inquiry) ────────────────────────────────
// Riceve il modulo di /international/ e lo inoltra al medico. Nessuno storage,
// nessuna risposta automatica al paziente.
//
// ATTENZIONE — il binding SEND_EMAIL (Cloudflare Email Routing) NON puo' funzionare
// su questo dominio: Email Routing richiede che Cloudflare gestisca l'MX della zona,
// mentre savianu.it ha l'MX su Google Workspace (aspmx.l.google.com) e nessun record
// cf2024-*.  _domainkey. Con questa configurazione Email Routing non e' attivabile e
// ogni send() fallisce -> 502 send_failed. Verificato 2026-10-04.
//
// Vie di consegna, in ordine di preferenza (vedi deliver()):
//   1. RESEND_API_KEY  (+ RESEND_FROM opzionale) — API HTTPS, non tocca l'MX.
//      Setup: creare un account Resend, verificare un dominio mittente con i record
//      DNS indicati (es. send.savianu.it), poi `wrangler secret put RESEND_API_KEY`.
//   2. SEND_EMAIL — resta come fallback se un giorno Email Routing gestisse l'MX.
//   Senza nessuna delle due: 502 no_sender (errore esplicito, non ambiguo).

const INQUIRY_TO = 'private@savianu.it';
const RATE_LIMIT_HOURS = 5;          // max emails per hour per IP

const rate = new Map();              // ip -> [timestamps] (per-isolate; best-effort)

function jsonResp(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

// Consegna del messaggio: Resend (API, compatibile con MX su Google Workspace),
// poi Email Routing come fallback. Solleva se non c'e' nessuna via utilizzabile,
// cosi' la risposta e' esplicita (no_sender) invece di un generico fallimento.
async function deliver(env, message) {
  if (env.RESEND_API_KEY) {
    const from = env.RESEND_FROM || 'savianu.it inquiries <noreply@savianu.it>';
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [INQUIRY_TO],
        reply_to: message.reply_to,
        subject: message.subject,
        text: message.text,
      }),
    });
    if (!r.ok) {
      const detail = await r.text().catch(() => '');
      console.error('intl-inquiry: resend HTTP ' + r.status + ' ' + detail.slice(0, 200));
      throw new Error('resend_' + r.status);
    }
    return 'resend';
  }
  if (env.SEND_EMAIL) {
    await env.SEND_EMAIL.send(message);
    return 'email_routing';
  }
  throw new Error('no_sender');
}

async function handleInquiry(request, env, ctx) {
  let data;
  try {
    data = await request.json();
  } catch {
    return jsonResp({ ok: false, error: 'invalid_body' }, 400);
  }

  // Honeypot + time-trap. NON un successo silenzioso: il client deve poter dire
  // all'utente che il messaggio non e' partito. `sent:false` copre anche i casi
  // "umani" del trap (invio entro 3 s dal caricamento, scheda aperta da >24 h),
  // che prima ricevevano "Thank you — your inquiry has been sent" senza invio.
  if (data.website || !data.ts || Date.now() - Number(data.ts) < 3000 ||
      Date.now() - Number(data.ts) > 86400000) {
    return jsonResp({ ok: true, sent: false, reason: 'challenge' });
  }

  const name = String(data.name || '').trim();
  const email = String(data.email || '').trim();
  const consent = data.consent === true;
  if (!name || name.length > 200 || consent !== true) {
    return jsonResp({ ok: false, error: 'invalid_fields' }, 400);
  }
  // Deliberately permissive email shape check — real validation is the MX round-trip.
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResp({ ok: false, error: 'invalid_email' }, 400);
  }

  const pick = (v, allowed) => (allowed.includes(v) ? v : '');
  const lang = pick(data.lang, ['en', 'it']);
  const status = pick(data.status, ['resident', 'second-home', 'visitor', 'nomad']);
  const reason = pick(data.reason, ['new-patient', 'documentation', 'coordination', 'home-visit', 'other']);
  if (!lang || !reason) {
    return jsonResp({ ok: false, error: 'invalid_fields' }, 400);
  }
  const note = String(data.note || '').trim().slice(0, 2000);
  const phone = String(data.phone || '').trim().slice(0, 40);

  // Best-effort rate limit (per isolate — resets on deploy; acceptable here)
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const now = Date.now();
  const hits = (rate.get(ip) || []).filter(t => now - t < 3600000);
  if (hits.length >= RATE_LIMIT_HOURS || (hits.length && now - hits[hits.length - 1] < 600000)) {
    return jsonResp({ ok: false, error: 'rate_limited' }, 429);
  }

  const label = {
    en: 'English', it: 'Italiano',
  };
  const reasonLabel = {
    'new-patient': 'New patient consultation',
    documentation: 'Medical documentation or certificate',
    coordination: 'Care coordination',
    'home-visit': 'Home visit request',
    other: 'Other',
  };
  const statusLabel = {
    resident: 'Resident',
    'second-home': 'Second-home owner',
    visitor: 'Visitor',
    nomad: 'Remote worker / digital nomad',
  };

  const lines = [
    'International patient inquiry — savianu.it/international/',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || '(not provided)'}`,
    `Preferred language: ${label[lang]}`,
    `Status: ${statusLabel[status] || '(not specified)'}`,
    `Reason: ${reasonLabel[reason]}`,
    `Note: ${note || '(none)'}`,
    '',
    'Privacy policy accepted: yes',
    '(Administrative details only - medical history to be collected through a secure channel.)',
  ].join('\n');

  const message = {
    from: 'savianu.it inquiries <noreply@savianu.it>',
    to: INQUIRY_TO,
    reply_to: email,                       // reply goes straight to the patient
    subject: `[International inquiry] ${reasonLabel[reason]} - ${name}`,
    text: lines,
  };

  try {
    hits.push(now);
    rate.set(ip, hits);
    const via = await deliver(env, message);
    return jsonResp({ ok: true, sent: true, via: via });
  } catch (e) {
    const code = String((e && e.message) || '');
    return jsonResp({ ok: false, error: code === 'no_sender' ? 'no_sender' : 'send_failed' }, 502);
  }
}

// ── Worker entry point ────────────────────────────────────────────────────────

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Inquiry form endpoint: handled entirely at the edge
    if (request.method === 'POST' && url.pathname === '/api/intl-inquiry') {
      return handleInquiry(request, env, ctx);
    }

    // Vecchi URL dei documenti scaricabili (ora su Google Drive): 301 permanente
    // invece del 404, così bookmark, email e PDF indicizzati restano raggiungibili.
    const pdfTarget = PDF_REDIRECTS[url.pathname];
    if (pdfTarget) {
      return Response.redirect(pdfTarget, 301);
    }

    // Legacy URLs: 301 before hitting the origin (they would 404 on GitHub Pages)
    const legacyTarget = LEGACY_REDIRECTS[url.pathname];
    if (legacyTarget) {
      url.pathname = legacyTarget;
      return Response.redirect(url.toString(), 301);
    }

    // Cross-origin redirects (absolute targets — see EXTERNAL_REDIRECTS)
    const externalTarget = EXTERNAL_REDIRECTS[url.pathname];
    if (externalTarget) {
      const target = new URL(externalTarget);
      target.search = url.search;   // preserve query string
      return Response.redirect(target.toString(), 302);
    }

    // ── Accept: text/markdown content negotiation (Markdown for Agents) ──────
    // Serve pre-rendered Markdown equivalents of key HTML pages so agents and
    // AI systems get clean, formatting-stripped text instead of scraping dense
    // JS-assembled HTML. Plan-independent (works on Cloudflare Free; no
    // Pro/Business "Markdown for Agents" zone setting required).
    // Map is generated by `node tools/gen-markdown.mjs --map` from
    // tools/markdown-routes.json. To add a page, edit the manifest (and its
    // markdown/<name>.md stub) and re-run, then redeploy this worker.
    const MARKDOWN_MAP = {
      '/':                 '/home.md',
      '/index.html':        '/home.md',
      '/ssn/':                 '/ssn/index.md',
      '/ssn/index.html': '/ssn/index.md',
      '/privati/':                 '/privati/index.md',
      '/privati/index.html': '/privati/index.md',
      '/colleghi/':                 '/colleghi/index.md',
      '/colleghi/index.html': '/colleghi/index.md',
      '/colleghi/comunicazioni-2026.html':                 '/colleghi/comunicazioni-2026.md',
      '/colleghi/criteri-appropriatezza.html':                 '/colleghi/criteri-appropriatezza.md',
      '/colleghi/adhd.html':                 '/colleghi/adhd.md',
      '/colleghi/codici-analisi-genetiche.html':                 '/colleghi/codici-analisi-genetiche.md',
      '/colleghi/note-operative.html':                 '/colleghi/note-operative.md',
      '/colleghi/risorse-informative.html':                 '/colleghi/risorse-informative.md',
      '/colleghi/modulistica/':                 '/colleghi/modulistica/index.md',
      '/colleghi/modulistica/index.html': '/colleghi/modulistica/index.md',
      '/ssn/certificato-malattia-chi-deve-farlo.html':                 '/ssn/certificato-malattia-chi-deve-farlo.md',
    };
    const acceptHeader = request.headers.get('Accept') || '';
    if (acceptHeader.includes('text/markdown')) {
      const mdPath = MARKDOWN_MAP[url.pathname];
      if (mdPath) {
        try {
          const mdUrl = url.origin + mdPath;
          const mdResp = await fetch(mdUrl, { redirect: 'follow' });
          if (mdResp.ok) {
            const mdText = await mdResp.text();
            const mdHeaders = new Headers();
            mdHeaders.set('Content-Type', 'text/markdown; charset=utf-8');
            mdHeaders.set('Vary', 'Accept');
            mdHeaders.set('Cache-Control', 'public, max-age=3600');
            mdHeaders.set('x-markdown-tokens', String(Math.ceil(mdText.length / 4)));
            // Preserve security-relevant headers on the markdown variant too
            for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
              if (['X-Content-Type-Options', 'Strict-Transport-Security',
                   'Referrer-Policy', 'Permissions-Policy'].includes(name)) {
                mdHeaders.set(name, value);
              }
            }
            return new Response(mdText, { status: 200, statusText: 'OK', headers: mdHeaders });
          }
        } catch {
          // Markdown fetch failed — fall through to the normal HTML response
        }
      }
    }

    // Pass the request to the origin as-is
    const response = await fetch(request);

    const contentType = response.headers.get('Content-Type') || '';

    // Fix sitemap.xml MIME type (GitHub Pages may serve as plain text)
    if (url.pathname === '/sitemap.xml') {
      const newHeaders = new Headers(response.headers);
      newHeaders.set('Content-Type', 'application/xml; charset=UTF-8');
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: newHeaders,
      });
    }

    // Asset non-HTML: il max-age di 4h imposto da Cloudflare (Browser Cache TTL)
    // vanifica il versioning `?v=` del repo — ogni visita riscarica CSS/JS/font
    // (cache-insight: ~136 KiB). Le URL con `?v=` sono content-addressed (la
    // chiave viene bumpata a ogni modifica), quindi possono stare immutabili.
    if (!contentType.includes('text/html')) {
      if (url.searchParams.has('v')) {
        const assetHeaders = new Headers(response.headers);
        assetHeaders.set('Cache-Control', 'public, max-age=31536000, immutable');
        return new Response(response.body, {
          status: response.status,
          statusText: response.statusText,
          headers: assetHeaders,
        });
      }
      if (url.pathname.startsWith('/assets/')) {
        const assetHeaders = new Headers(response.headers);
        assetHeaders.set('Cache-Control', 'public, max-age=86400');
        return new Response(response.body, {
          status: response.status,
          statusText: response.statusText,
          headers: assetHeaders,
        });
      }
      return response;
    }

    // Clone headers and inject security headers
    const newHeaders = new Headers(response.headers);
    const isNeutral = url.pathname.startsWith('/neutro/');
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
      newHeaders.set(name, isNeutral && name === 'Content-Security-Policy' ? NEUTRAL_CSP : value);
    }
    // La versione neutra è condivisibile ma non deve essere indicizzata: la pagina
    // porta già <meta name="robots" content="noindex">, questo copre anche il caso
    // in cui il file venga servito senza <head> interpretabile dai crawler.
    if (isNeutral) newHeaders.set('X-Robots-Tag', 'noindex, follow');

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: newHeaders,
    });
  },
};
