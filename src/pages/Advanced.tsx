import { useEffect, useState } from 'react'

type Section = {
  id: string
  label: string
  kicker: string
  title: string
}

const sections: Section[] = [
  { id: 'how-it-works', label: 'How the site works', kicker: 'The basics', title: 'What your website actually is' },
  { id: 'git', label: 'Git basics', kicker: 'Version control', title: 'Git: the basics (and why you don\'t need to memorise it)' },
  { id: 'favicon', label: 'Favicon & branding', kicker: 'Branding', title: 'The small details that make it feel real' },
  { id: 'seo', label: 'Search (SEO)', kicker: 'SEO', title: 'Helping people find the practice on Google' },
  { id: 'social', label: 'Social sharing', kicker: 'Sharing', title: 'How your link looks when shared' },
  { id: 'performance', label: 'Performance & images', kicker: 'Performance', title: 'A fast site is a trustworthy site' },
  { id: 'accessibility', label: 'Accessibility', kicker: 'Accessibility', title: 'Make it usable for everyone' },
  { id: 'analytics', label: 'Analytics & privacy', kicker: 'Measurement', title: 'Understanding visitors without compromising privacy' },
  { id: 'structure', label: 'Files & structure', kicker: 'Under the hood', title: 'How the project is organised' },
  { id: 'maintenance', label: 'Ongoing care', kicker: 'Maintenance', title: 'Keeping it healthy over time' },
]

export default function Advanced() {
  const [active, setActive] = useState('how-it-works')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 },
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <header className="masthead masthead-alt">
        <div className="masthead-inner">
          <p className="eyebrow">Beyond the basics</p>
          <h1>How the website works &amp; how to grow it</h1>
          <p className="lede">
            A plain-English guide to the architecture behind the site, plus the practical next steps
            &mdash; like a favicon, search engine optimisation, and performance &mdash; that make a
            simple site feel polished and easy to find.
          </p>
          <div className="masthead-meta">
            <span>No jargon required</span>
            <span className="dot" aria-hidden="true">•</span>
            <span>Safe, no-regrets improvements</span>
          </div>
        </div>
      </header>

      <div className="layout">
        <nav className="sidenav" aria-label="Sections">
          <p className="nav-title">On this page</p>
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={active === s.id ? 'active' : ''}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <main className="content">
          <section id="how-it-works" className="section">
            <p className="kicker">The basics</p>
            <h2>What your website actually is</h2>
            <p>
              The site you built is a <strong>static front-end website</strong>. That sounds technical, but the idea is simple:
              it&apos;s a set of files (HTML, CSS, and JavaScript) that a browser knows how to display. There is no server
              running your own code and no database &mdash; which is why it&apos;s fast, cheap, and secure.
            </p>
            <div className="card-grid">
              <div className="mini-card">
                <p className="mini-label">Vite</p>
                <p>The build tool. It turns your source code into optimised files for the web, and gives you a live-preview server while you work (<code>npm run dev</code>).</p>
              </div>
              <div className="mini-card">
                <p className="mini-label">React</p>
                <p>The UI library. It lets you build the page out of small, reusable pieces (components) instead of one giant HTML file.</p>
              </div>
              <div className="mini-card">
                <p className="mini-label">TypeScript</p>
                <p>JavaScript with type checking. It catches small mistakes early and makes the code easier to change safely.</p>
              </div>
            </div>
            <h3>The journey from your laptop to a patient&apos;s screen</h3>
            <ol className="steps">
              <li><span className="step-num">1</span><div><p><strong>You edit files</strong> in <code>C:\projects\doctor-jen</code> (with Open Code or by hand).</p></div></li>
              <li><span className="step-num">2</span><div><p><strong>You push to GitHub.</strong> GitHub stores the source code and its history.</p></div></li>
              <li><span className="step-num">3</span><div><p><strong>Vercel builds it.</strong> Vercel runs <code>npm run build</code>, which produces a <code>dist/</code> folder of ready-to-serve files.</p></div></li>
              <li><span className="step-num">4</span><div><p><strong>Cloudflare + Vercel serve it.</strong> When someone visits your domain, Cloudflare (DNS/proxy) routes them to Vercel, which delivers the files over HTTPS.</p></div></li>
            </ol>
            <div className="note">
              <p className="note-title">Why this architecture is a good choice</p>
              <p>Each piece has one job and can be replaced independently. Don&apos;t like Vercel later? Move the same repo to Cloudflare Pages or Netlify. Want a different developer? They get a normal GitHub repo. This is what “no regrets” looks like in practice.</p>
            </div>
          </section>

          <section id="git" className="section">
            <p className="kicker">Version control</p>
            <h2>Git: the basics (and why you don&apos;t need to memorise it)</h2>
            <p>
              <strong>Git</strong> is the change-history tool behind GitHub. It keeps snapshots of your project so you can see what changed, undo mistakes, and safely try ideas. You already met it in the getting-started guide &mdash; this is just the mental model.
            </p>

            <h3>The three commands that matter most</h3>
            <ol className="steps">
              <li>
                <span className="step-num">1</span>
                <div>
                  <p><strong>Add</strong> &mdash; choose which changed files to include in the next snapshot.</p>
                  <pre><code>git add .</code></pre>
                </div>
              </li>
              <li>
                <span className="step-num">2</span>
                <div>
                  <p><strong>Commit</strong> &mdash; save a snapshot with a short message describing it.</p>
                  <pre><code>git commit -m "Update contact details"</code></pre>
                </div>
              </li>
              <li>
                <span className="step-num">3</span>
                <div>
                  <p><strong>Push</strong> &mdash; upload your commits to GitHub (which is what triggers Vercel to publish).</p>
                  <pre><code>git push</code></pre>
                </div>
              </li>
            </ol>

            <p>A couple of handy checks:</p>
            <pre><code>{`git status    # what has changed?
git pull      # get the latest from GitHub (useful if you edited on another machine)`}</code></pre>

            <div className="note tip">
              <p className="note-title">You don&apos;t need to memorise this</p>
              <p>
                Open Code (or any AI coding tool) can run Git commands for you from plain English. You can just say things like
                <em> “show me what changed”</em>, <em>“commit this with a clear message”</em>, or <em>“push my changes to GitHub”</em>.
                A detailed understanding of Git isn&apos;t required &mdash; it&apos;s enough to know the idea: <strong>add</strong> selects changes,
                <strong> commit</strong> saves a snapshot, <strong>push</strong> publishes it.
              </p>
            </div>
          </section>

          <section id="favicon" className="section">
            <p className="kicker">Branding</p>
            <h2>The small details that make it feel real</h2>
            <p>
              A <strong>favicon</strong> is the small icon shown in the browser tab, bookmarks, and phone home-screen shortcuts.
              It&apos;s a tiny thing that makes the site feel finished and trustworthy.
            </p>
            <h3>How to add one</h3>
            <ul>
              <li><strong>Simple option (what this site uses):</strong> put a <code>favicon.svg</code> in the <code>public/</code> folder and reference it from <code>index.html</code> with <code>&lt;link rel="icon" href="/favicon.svg" /&gt;</code>. An SVG stays sharp at any size.</li>
              <li><strong>More complete option:</strong> also provide a <code>favicon.ico</code> (32x32) and an Apple touch icon (<code>apple-touch-icon.png</code>, 180x180) for older browsers and iOS home screens.</li>
              <li><strong>Keep it simple.</strong> A single letter, a simple mark, or the practice initials on a calm colour works well at small sizes. Avoid fine detail.</li>
            </ul>
            <div className="note tip">
              <p className="note-title">Easy way to generate one</p>
              <p>You can ask Open Code: “create a simple SVG favicon for a GP practice called [name], using a calm green, and save it to <code>public/favicon.svg</code>”. Or use a free generator like RealFaviconGenerator to produce a full set.</p>
            </div>
            <h3>Other small branding touches</h3>
            <ul>
              <li><strong>Page title:</strong> the <code>&lt;title&gt;</code> in <code>index.html</code> is what shows in the tab and in Google results. Make it specific, e.g. “Dr Jen [Surname] | Private GP in [Area]”.</li>
              <li><strong>Consistent name and contact details</strong> across the site, Google listing, and any directories &mdash; consistency helps trust and search.</li>
            </ul>
          </section>

          <section id="seo" className="section">
            <p className="kicker">SEO</p>
            <h2>Helping people find the practice on Google</h2>
            <p>
              <strong>SEO (search engine optimisation)</strong> is just making it easy for Google to understand what your site is about and who it&apos;s for. For a local private GP practice, the basics go a long way.
            </p>

            <h3>The essentials (high impact, low effort)</h3>
            <ol className="steps">
              <li><span className="step-num">1</span><div><p><strong>A clear page title and meta description.</strong> In <code>index.html</code>, set a descriptive <code>&lt;title&gt;</code> and a <code>&lt;meta name="description" ...&gt;</code>. The description is the snippet people see under your link in Google.</p>
              <pre><code>{`<title>Dr Jen [Surname] | Private GP in [Town]</title>
<meta name="description" content="Private GP appointments with Dr Jen [Surname] in [Town]. Friendly, unhurried care. Book an enquiry online." />`}</code></pre></div></li>
              <li><span className="step-num">2</span><div><p><strong>One clear H1 per page, with real headings.</strong> Use headings in order (H1, then H2, then H3). Put the key service and location in plain words on the page (e.g. “Private GP in [Town]”).</p></div></li>
              <li><span className="step-num">3</span><div><p><strong>Set up a Google Business Profile.</strong> For a local practice this matters more than most technical SEO. It&apos;s what powers the map/listing result. Use the same name, address/area, phone and website as on the site.</p></div></li>
              <li><span className="step-num">4</span><div><p><strong>Use your real domain with HTTPS.</strong> You already get this from Cloudflare + Vercel. A secure, custom domain is a trust signal.</p></div></li>
              <li><span className="step-num">5</span><div><p><strong>Submit your site to Google Search Console.</strong> Go to <a href="https://search.google.com/search-console" target="_blank" rel="noreferrer">search.google.com/search-console</a>, add your domain, verify it (via a Cloudflare DNS TXT record), and submit your sitemap. This tells Google your site exists and shows any crawl issues.</p></div></li>
            </ol>

            <h3>A small but useful file: robots.txt and sitemap</h3>
            <p>These live in the <code>public/</code> folder so they get served at the root of your site.</p>
            <pre><code>{`# public/robots.txt
User-agent: *
Allow: /

Sitemap: https://www.yourdomain.co.uk/sitemap.xml`}</code></pre>
            <p>A <code>sitemap.xml</code> lists your pages. For a tiny site you can write it by hand:</p>
            <pre><code>{`<!-- public/sitemap.xml -->
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://www.yourdomain.co.uk/</loc></url>
  <url><loc>https://www.yourdomain.co.uk/advanced</loc></url>
</urlset>`}</code></pre>

            <h3>A prompt to get Open Code to handle SEO</h3>
            <p>
              Once your real practice details are decided, you can paste a prompt like this into Open Code (in your project folder). It tells the agent exactly what to change, so you don&apos;t have to edit meta tags by hand.
            </p>
            <div className="prompt-block">
              <p className="prompt-label">Template prompt (copy and adapt)</p>
              <pre><code>{`Please SEO-optimise this website for a small UK private GP practice. Use the real details below and make the changes directly in the code.

Practice details:
- Doctor name: [Dr Jennifer ...]
- Practice name: [Practice name]
- Town/area served: [Town/area, e.g. Solihull, West Midlands]
- Main services: [e.g. private GP appointments, health checks, women's health]
- Website URL: [https://www.yourdomain.co.uk]
- Phone/email shown on site: [phone / email]

Do the following:
1. Update index.html: write a clear, specific <title> (e.g. "Dr [Name] | Private GP in [Town]") and a meta description (~150 chars) that mentions the service and area in plain English.
2. Add canonical, Open Graph, and Twitter meta tags (og:title, og:description, og:url, og:type, og:image, twitter:card). Point og:image at /og-image.jpg (I will add that file to public/).
3. Make sure each page has one clear H1 and a sensible heading structure (H2/H3) that uses the real service/area wording naturally (no keyword stuffing).
4. Add/refresh public/robots.txt and public/sitemap.xml using my real domain, listing the real pages.
5. Add meaningful alt text for any non-decorative images; use empty alt="" for purely decorative ones.
6. Keep it privacy-friendly: do not add analytics, tracking scripts, or third-party cookies.
7. Keep the site fast and accessible (semantic HTML, good contrast, no unnecessary scripts).

Show me a summary of the files you changed.`}</code></pre>
            </div>

            <div className="note">
              <p className="note-title">Honest expectation</p>
              <p>A new site won&apos;t rank instantly. For a niche local practice, clear content + a Google Business Profile + a real domain is usually enough to be findable by name and by “private GP in [area]” over time. Be wary of anyone promising instant rankings.</p>
            </div>
          </section>

          <section id="social" className="section">
            <p className="kicker">Sharing</p>
            <h2>How your link looks when shared</h2>
            <p>
              When someone shares your link on WhatsApp, iMessage, Facebook, or LinkedIn, those platforms read special
              “Open Graph” tags to build the preview card (title, description, image).
            </p>
            <h3>The key tags</h3>
            <pre><code>{`<meta property="og:title" content="Dr Jen [Surname] | Private GP in [Town]" />
<meta property="og:description" content="Friendly, unhurried private GP care." />
<meta property="og:image" content="https://www.yourdomain.co.uk/og-image.jpg" />
<meta property="og:url" content="https://www.yourdomain.co.uk/" />
<meta property="og:type" content="website" />
<meta name="twitter:card" content="summary_large_image" />`}</code></pre>
            <ul>
              <li><strong>The image</strong> (<code>og:image</code>) should be a calm, branded image (1200&times;630px works well). Put it in <code>public/</code>.</li>
              <li><strong>No tracking needed.</strong> These are just tags in your HTML; they don&apos;t add cookies.</li>
            </ul>
            <div className="note tip">
              <p className="note-title">Ask Open Code to do it</p>
              <p>Once you have your real practice details, you can ask Open Code: “add SEO and Open Graph meta tags to <code>index.html</code> for this practice…” and paste in the real name, area, and description.</p>
            </div>
          </section>

          <section id="performance" className="section">
            <p className="kicker">Performance</p>
            <h2>A fast site is a trustworthy site</h2>
            <p>
              Speed helps patients on mobile connections and is also a small search-ranking factor. The good news: a simple Vite static site is fast by default.
            </p>
            <ul>
              <li><strong>Keep images light.</strong> Large photos are the #1 cause of slow sites. Resize images before adding them (e.g. max ~1600px wide for a hero, smaller for others) and prefer modern formats like WebP where possible.</li>
              <li><strong>Don&apos;t add heavy extras.</strong> Avoid big sliders, video backgrounds, or lots of third-party scripts. Every script adds weight and potential privacy risk.</li>
              <li><strong>Use system fonts (like you are now).</strong> Helvetica/system fonts load instantly because they&apos;re already on the device. Custom web fonts can slow things down unless handled carefully.</li>
              <li><strong>Test it.</strong> Run <a href="https://pagespeed.web.dev/" target="_blank" rel="noreferrer">PageSpeed Insights</a> on your live URL. Aim for “good” on mobile; don&apos;t obsess over a perfect score.</li>
            </ul>
          </section>

          <section id="accessibility" className="section">
            <p className="kicker">Accessibility</p>
            <h2>Make it usable for everyone</h2>
            <p>
              Accessibility means people can use the site regardless of vision, motor ability, or device. For a GP practice it&apos;s both the right thing to do and good for reach.
            </p>
            <ul>
              <li><strong>Good contrast.</strong> Dark text on a light background (as used here) is readable. Avoid light grey text on white.</li>
              <li><strong>Real headings and buttons.</strong> Use proper heading levels and real links/buttons so screen readers and keyboards work.</li>
              <li><strong>Alt text for images.</strong> Any meaningful image needs a short description in its <code>alt</code> attribute. Decorative images can use <code>alt=""</code>.</li>
              <li><strong>Keyboard friendly.</strong> You should be able to tab through links and buttons. Visible focus styles help.</li>
              <li><strong>Plain language.</strong> Clear wording helps everyone, including anxious patients and non-native speakers.</li>
            </ul>
            <div className="note">
              <p className="note-title">Quick check</p>
              <p>Try using the site with just your keyboard (Tab/Enter), and zoom the page to 200%. If nothing breaks and everything is readable, you&apos;re in good shape.</p>
            </div>
          </section>

          <section id="analytics" className="section">
            <p className="kicker">Measurement</p>
            <h2>Understanding visitors without compromising privacy</h2>
            <p>
              It&apos;s natural to want to know “how many people visited the site?” &mdash; but be careful: many analytics tools set cookies and collect personal data, which creates UK GDPR obligations (and cookie-banner clutter).
            </p>
            <ul>
              <li><strong>Start with nothing.</strong> For a brand-new practice site, you may not need analytics at all. Your enquiries will tell you if it&apos;s working.</li>
              <li><strong>If you do want numbers, choose privacy-friendly analytics.</strong> Tools like Cloudflare Web Analytics (cookie-free, available with your Cloudflare account) or Plausible give simple visit counts without invasive tracking.</li>
              <li><strong>Avoid Google Analytics by default.</strong> It works, but it brings cookies, consent requirements, and extra configuration to stay compliant. Only add it if you genuinely need it.</li>
              <li><strong>Update your privacy policy.</strong> If you add any analytics or embeds, your privacy notice must mention them honestly.</li>
            </ul>
            <div className="note warn">
              <p className="note-title">Privacy first</p>
              <p>Because this is a medical practice site, the safest default is minimal tracking. Don&apos;t add tools “just because” &mdash; each one is another thing to maintain and disclose.</p>
            </div>
          </section>

          <section id="structure" className="section">
            <p className="kicker">Under the hood</p>
            <h2>How the project is organised</h2>
            <p>A quick map of the files in <code>doctor-jen</code>, so nothing feels mysterious:</p>
            <pre><code>{`doctor-jen/
  index.html          ← the page shell (title, meta tags, favicon link)
  package.json        ← project name + the commands you can run
  public/             ← static files served as-is (favicon, images, robots.txt)
    favicon.svg
  src/                ← the actual site code
    main.tsx          ← starts the app
    App.tsx           ← the app shell / routing
    index.css         ← global styles (fonts, colours)
    App.css           ← layout and component styles
    pages/            ← the pages (Home, Advanced)
  dist/               ← built output (generated, not edited by hand)`}</code></pre>
            <ul>
              <li><strong>To change content:</strong> edit the page files in <code>src/pages/</code>.</li>
              <li><strong>To change colours/fonts/spacing:</strong> edit <code>src/index.css</code> and <code>src/App.css</code>.</li>
              <li><strong>To add an image:</strong> drop it in <code>public/</code> and reference it as <code>/your-image.jpg</code>.</li>
              <li><strong><code>dist/</code> is generated.</strong> Never edit it by hand; <code>npm run build</code> recreates it.</li>
            </ul>
          </section>

          <section id="maintenance" className="section">
            <p className="kicker">Maintenance</p>
            <h2>Keeping it healthy over time</h2>
            <ul>
              <li><strong>Keep content current.</strong> The most important “maintenance” is accurate info: services, fees, contact details, and the privacy notice.</li>
              <li><strong>Renew the domain.</strong> Auto-renew should be on in Cloudflare (Section 1). Make sure the card on file stays valid.</li>
              <li><strong>Check the site works after changes.</strong> Run <code>npm run dev</code> locally, click around (especially on mobile width), then push.</li>
              <li><strong>Update dependencies occasionally.</strong> Every few months you can ask Open Code to “update npm dependencies to safe versions and make sure the build passes”. Don&apos;t ignore this forever, but don&apos;t panic about it weekly either.</li>
              <li><strong>Keep access secure.</strong> 2FA on Cloudflare/GitHub/Vercel/Google stays on. If someone leaves the practice, remove their access.</li>
              <li><strong>Backups are mostly handled.</strong> Code is on GitHub and your machine; the live site can be rebuilt from GitHub at any time. The real things to protect are the domain, the Google Workspace data, and admin account access.</li>
            </ul>
            <div className="note tip">
              <p className="note-title">A good next step</p>
              <p>Once the basics are live, the highest-value improvements are: a real favicon, a clear meta description, a Google Business Profile, and a proper privacy notice with your real details filled in. All small, all worthwhile.</p>
            </div>
          </section>

          <footer className="footer">
            <p className="footer-brand">Ben &amp; Jen &middot; Practice website setup guide</p>
            <p className="footer-note">
              This page is practical guidance for a simple static site. It is not legal or clinical compliance advice.
            </p>
          </footer>
        </main>
      </div>
    </>
  )
}
