import { useEffect, useState } from 'react'
import './App.css'

type Section = {
  id: string
  label: string
  kicker: string
  title: string
}

const sections: Section[] = [
  { id: 'overview', label: 'Overview', kicker: 'Start here', title: 'A practical setup plan' },
  { id: 'domain-1', label: '1. Domain & DNS', kicker: 'Section 1', title: 'Register a domain with Cloudflare' },
  { id: 'domain-2', label: '2. Open Code', kicker: 'Section 2', title: 'Install Open Code and work locally' },
  { id: 'domain-3', label: '3. GitHub', kicker: 'Section 3', title: 'Use GitHub for version control' },
  { id: 'domain-4', label: '4. Prerequisites', kicker: 'Section 4', title: 'Install Node.js and the tools you need' },
  { id: 'domain-5', label: '5. Build the site', kicker: 'Section 5', title: 'Build a simple, no-regrets website' },
  { id: 'domain-6', label: '6. Vercel', kicker: 'Section 6', title: 'Deploy with Vercel and connect DNS' },
  { id: 'domain-7', label: '7. Google Workspace', kicker: 'Section 7', title: 'Set up Google Workspace on your domain' },
  { id: 'domain-8', label: '8. Recommended tools', kicker: 'Section 8', title: 'Helpful tools for a clinical practice' },
  { id: 'domain-9', label: '9. Records', kicker: 'Section 9', title: 'A sensible structure for medical records' },
  { id: 'evaluation', label: 'Open Code vs Claude Code', kicker: 'Evaluation', title: 'Is Open Code the better choice here?' },
]

function App() {
  const [active, setActive] = useState('overview')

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
    <div className="app">
      <header className="masthead">
        <div className="masthead-inner">
          <p className="eyebrow">A guide for Ben &amp; Jen</p>
          <h1>Launching Jen&apos;s private GP practice website</h1>
          <p className="lede">
            Practical, step-by-step instructions for registering a domain, building a simple website,
            and setting up the supporting tools. The goal is a setup that is easy to maintain, safe by
            default, and won&apos;t box you in later.
          </p>
          <div className="masthead-meta">
            <span>Built around Cloudflare, GitHub, Vercel &amp; Google Workspace</span>
            <span className="dot" aria-hidden="true">•</span>
            <span>Front-end only, no backend to maintain</span>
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
          <section id="overview" className="section">
            <p className="kicker">Start here</p>
            <h2>A practical setup plan</h2>
            <p>
              This guide is written for someone with little web development experience. It recommends a
              <strong> simple, front-end-only website</strong> (no database, no custom backend) deployed on
              reliable, mostly-free infrastructure. That keeps things fast, cheap, and hard to break.
            </p>
            <div className="card-grid">
              <div className="mini-card">
                <p className="mini-label">The stack</p>
                <p>Cloudflare (domain/DNS) + Vite/React (site) + GitHub (code) + Vercel (hosting).</p>
              </div>
              <div className="mini-card">
                <p className="mini-label">The principle</p>
                <p>Make “no regrets” choices now: you can change design, host, or developer later without being locked in.</p>
              </div>
              <div className="mini-card">
                <p className="mini-label">Time needed</p>
                <p>A couple of focused hours to get the basics live. The content can be refined afterwards.</p>
              </div>
            </div>
            <div className="note">
              <p className="note-title">A note on safety</p>
              <p>
                Because Jen is a GP, assume anything related to patients may be sensitive. Keep patient data
                out of the website itself. The website should only publish information and provide a way to get
                in touch; patient records belong in properly controlled systems (covered in Sections 7 and 9).
              </p>
            </div>
          </section>

          <section id="domain-1" className="section">
            <p className="kicker">Section 1</p>
            <h2>Register a domain with Cloudflare</h2>
            <p>
              A domain is your address on the web (for example, <code>drjen.co.uk</code>). Cloudflare is a good
              place to register it because you get DNS management and built-in protection in one place, at
              cost price for many domains.
            </p>

            <h3>Step by step</h3>
            <ol className="steps">
              <li>
                <span className="step-num">1</span>
                <div>
                  <p><strong>Create a Cloudflare account.</strong> Go to <a href="https://dash.cloudflare.com/sign-up" target="_blank" rel="noreferrer">dash.cloudflare.com/sign-up</a> and sign up with an email you control. Turn on two-factor authentication (My Profile &rarr; Authentication) straight away.</p>
                </div>
              </li>
              <li>
                <span className="step-num">2</span>
                <div>
                  <p><strong>Search for and buy the domain.</strong> In the dashboard go to <em>Domain Registration &rarr; Register Domains</em>. Search for the name you want. For a UK GP practice, a <code>.co.uk</code> or <code>.uk</code> domain is sensible and familiar to patients.</p>
                </div>
              </li>
              <li>
                <span className="step-num">3</span>
                <div>
                  <p><strong>Enter registrant details and purchase.</strong> Use accurate contact details (the legal owner of the domain). Keep <em>Auto-renew</em> on so the domain never accidentally lapses.</p>
                </div>
              </li>
              <li>
                <span className="step-num">4</span>
                <div>
                  <p><strong>Know where DNS lives.</strong> Once registered, your domain&apos;s DNS is managed in Cloudflare under <em>Websites &rarr; [your domain] &rarr; DNS &rarr; Records</em>. This is where you will point the domain at your website host (Vercel) later.</p>
                </div>
              </li>
            </ol>

            <h3>What you&apos;ll actually do in Cloudflare day to day</h3>
            <ul>
              <li><strong>Manage DNS records.</strong> A DNS record is a small instruction that tells the internet where to find things for your domain. The main ones you&apos;ll use are <code>A</code> / <code>CNAME</code> records (for the website) and <code>MX</code> / <code>TXT</code> records (for email, in Section 7).</li>
              <li><strong>Point the domain at your deployment.</strong> When the site is live on Vercel, you&apos;ll add a record that points your domain to Vercel. Vercel will show you the exact record to add.</li>
              <li><strong>Use Cloudflare&apos;s proxy for protection.</strong> For website records you can turn the proxy on (the orange cloud). This hides your origin server&apos;s address and lets Cloudflare absorb malicious traffic. Keep the proxy <em>off</em> (grey cloud, “DNS only”) for mail-related records.</li>
            </ul>

            <div className="note tip">
              <p className="note-title">Tip</p>
              <p>Pick a domain that is short, easy to spell over the phone, and clearly tied to the practice name. Avoid hyphens and numbers if you can.</p>
            </div>
          </section>

          <section id="domain-2" className="section">
            <p className="kicker">Section 2</p>
            <h2>Install Open Code and work locally</h2>
            <p>
              <strong>Open Code</strong> is an open-source coding agent that runs in your terminal. You describe what you want in plain English and it reads, writes, and runs code in a folder on your machine. We&apos;ll use the <strong>Big Pickle</strong> model, which is free and capable enough for building and editing a site like this.
            </p>

            <h3>How this differs from Claude Code</h3>
            <p>
              If you&apos;ve used Claude Code, the experience will feel familiar: you chat in a terminal and an agent works on your files. The key differences:
            </p>
            <ul>
              <li><strong>Open and model-agnostic.</strong> Open Code isn&apos;t tied to one provider. You can switch models (including Big Pickle, which is free) rather than being locked to Anthropic&apos;s models and pricing.</li>
              <li><strong>You stay in control of the folder.</strong> It works inside a directory you choose. You can see every file it creates, open them in File Explorer, and back them up however you like.</li>
              <li><strong>Transparent permissions.</strong> It asks before taking sensitive actions (like running commands) so you can see what&apos;s happening. That&apos;s a helpful safety net when you&apos;re learning.</li>
              <li><strong>Free to start.</strong> With Big Pickle there&apos;s no subscription needed to get going, which makes it low-risk to experiment.</li>
            </ul>

            <h3>Install Open Code (Windows)</h3>
            <ol className="steps">
              <li>
                <span className="step-num">1</span>
                <div>
                  <p><strong>Open PowerShell.</strong> Press the Windows key, type <code>PowerShell</code>, and open it. (You don&apos;t need “Run as administrator”.)</p>
                </div>
              </li>
              <li>
                <span className="step-num">2</span>
                <div>
                  <p><strong>Run the installer.</strong> Paste this command and press Enter:</p>
                  <pre><code>irm https://opencode.ai/install.ps1 | iex</code></pre>
                  <p className="muted">This downloads and installs Open Code. If Windows asks for permission, allow it.</p>
                </div>
              </li>
              <li>
                <span className="step-num">3</span>
                <div>
                  <p><strong>Close and reopen PowerShell</strong> so the <code>opencode</code> command is recognised.</p>
                </div>
              </li>
            </ol>

            <h3>Create your project folder and launch it</h3>
            <ol className="steps">
              <li>
                <span className="step-num">1</span>
                <div>
                  <p><strong>Create a projects folder.</strong> In File Explorer, go to <code>C:\</code> and create a folder called <code>projects</code> (so you have <code>C:\projects</code>). Inside it, create a folder called <code>doctor-jen</code>.</p>
                  <p className="muted">You can also do this in PowerShell:</p>
                  <pre><code>{`mkdir C:\\projects\\doctor-jen`}</code></pre>
                </div>
              </li>
              <li>
                <span className="step-num">2</span>
                <div>
                  <p><strong>Open that folder in a terminal.</strong> In File Explorer, open <code>C:\projects\doctor-jen</code>. Right-click in an empty area of the folder and choose <em>Open in Terminal</em> (or <em>Open PowerShell window here</em> on older Windows).</p>
                </div>
              </li>
              <li>
                <span className="step-num">3</span>
                <div>
                  <p><strong>Launch Open Code.</strong> Type the following and press Enter:</p>
                  <pre><code>opencode</code></pre>
                  <p>Open Code will start in that folder. When prompted to pick a model/provider, choose <strong>Big Pickle</strong>. From here you can talk to it in plain English and it will build the site inside this folder.</p>
                </div>
              </li>
            </ol>

            <div className="note">
              <p className="note-title">Good habit</p>
              <p>Always check which folder your terminal is in before you start. Open Code works on the files in the current folder &mdash; which is exactly what you want, as long as you opened the right one.</p>
            </div>
          </section>

          <section id="domain-3" className="section">
            <p className="kicker">Section 3</p>
            <h2>Use GitHub for version control</h2>
            <p>
              <strong>GitHub</strong> is where your code will live online. It gives you two big things: a backup of your work, and a history of every change. That history (called “version control”, powered by a tool named <code>git</code>) means you can try ideas safely &mdash; if something breaks, you can go back to a version that worked.
            </p>

            <h3>Why this matters</h3>
            <ul>
              <li>You can experiment on your own machine and only “push” changes when you&apos;re happy with them.</li>
              <li>Vercel (Section 6) connects to GitHub and automatically publishes your site whenever you push an update.</li>
              <li>It gives you a clean record of what changed and when &mdash; useful if you ever get help from someone else.</li>
            </ul>

            <h3>Set it up</h3>
            <ol className="steps">
              <li>
                <span className="step-num">1</span>
                <div>
                  <p><strong>Create a GitHub account.</strong> Go to <a href="https://github.com/signup" target="_blank" rel="noreferrer">github.com/signup</a> and register. Use a personal email you control and turn on two-factor authentication.</p>
                </div>
              </li>
              <li>
                <span className="step-num">2</span>
                <div>
                  <p><strong>Install Git for Windows.</strong> Download it from <a href="https://git-scm.com/download/win" target="_blank" rel="noreferrer">git-scm.com/download/win</a> and run the installer. The default options are fine. After installing, reopen PowerShell.</p>
                </div>
              </li>
              <li>
                <span className="step-num">3</span>
                <div>
                  <p><strong>Create an SSH key (the easy, password-free way to connect).</strong> An SSH key is a pair of files that proves your computer to GitHub, so you don&apos;t have to type a password every time. In PowerShell, run:</p>
                  <pre><code>{`ssh-keygen -t ed25519 -C "your-email@example.com"`}</code></pre>
                  <p className="muted">Press Enter to accept the default file location, and optionally set a passphrase. Then start the agent and add the key:</p>
                  <pre><code>{`Get-Service ssh-agent | Set-Service -StartupType Automatic
Start-Service ssh-agent
ssh-add $env:USERPROFILE\\.ssh\\id_ed25519`}</code></pre>
                </div>
              </li>
              <li>
                <span className="step-num">4</span>
                <div>
                  <p><strong>Add the key to GitHub.</strong> Copy your public key to the clipboard:</p>
                  <pre><code>{`Get-Content $env:USERPROFILE\\.ssh\\id_ed25519.pub | Set-Clipboard`}</code></pre>
                  <p>Then in GitHub go to <em>Settings &rarr; SSH and GPG keys &rarr; New SSH key</em>, give it a name like “Ben&apos;s laptop”, and paste the key. Test it:</p>
                  <pre><code>ssh -T git@github.com</code></pre>
                  <p className="muted">You should see a message confirming you&apos;re authenticated.</p>
                </div>
              </li>
              <li>
                <span className="step-num">5</span>
                <div>
                  <p><strong>Create an empty repository on GitHub.</strong> Click <em>New repository</em>, name it (e.g. <code>doctor-jen-site</code>), keep it <strong>Private</strong> if you prefer, and <em>do not</em> tick “Add a README” (your project will already have files). Create it.</p>
                </div>
              </li>
              <li>
                <span className="step-num">6</span>
                <div>
                  <p><strong>Connect your local folder to GitHub and push.</strong> In your project folder (<code>C:\projects\doctor-jen</code>) run these commands (replace the URL with the SSH URL GitHub shows you):</p>
                  <pre><code>{`git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin git@github.com:YOUR-USERNAME/doctor-jen-site.git
git push -u origin main`}</code></pre>
                </div>
              </li>
            </ol>

            <div className="note tip">
              <p className="note-title">You can ask Open Code to help</p>
              <p>
                Once Open Code is running in your project folder, you can ask it things like <em>“stage my changes and push them to GitHub with a clear commit message”</em>. Big Pickle can handle the day-to-day staging and pushing. The one-time setup above (GitHub account, SSH key, creating the repo, the first <code>git init</code>/<code>remote</code> link) is easiest to do yourself manually &mdash; after that, Open Code can take care of the routine.
              </p>
            </div>
          </section>

          <section id="domain-4" className="section">
            <p className="kicker">Section 4</p>
            <h2>Install Node.js and the tools you need</h2>
            <p>
              To build and preview the website on your own machine you need <strong>Node.js</strong> (the engine that runs JavaScript tooling) and <strong>npm</strong> (the Node package manager, which comes with it). On Windows, the most frictionless way to install them is via <strong>Chocolatey</strong>, a package manager for Windows.
            </p>

            <h3>1. Install Chocolatey</h3>
            <ol className="steps">
              <li>
                <span className="step-num">1</span>
                <div>
                  <p>Open PowerShell <strong>as Administrator</strong> (search for PowerShell, right-click, <em>Run as administrator</em>).</p>
                </div>
              </li>
              <li>
                <span className="step-num">2</span>
                <div>
                  <p>Run this command (from <a href="https://chocolatey.org/install" target="_blank" rel="noreferrer">chocolatey.org/install</a>):</p>
                  <pre><code>{`Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))`}</code></pre>
                </div>
              </li>
              <li>
                <span className="step-num">3</span>
                <div>
                  <p>Close and reopen PowerShell (normal, not admin is fine from now on) and check it worked:</p>
                  <pre><code>choco -v</code></pre>
                </div>
              </li>
            </ol>

            <h3>2. Install Node.js (includes npm)</h3>
            <ol className="steps">
              <li>
                <span className="step-num">1</span>
                <div>
                  <p>In an Administrator PowerShell, run:</p>
                  <pre><code>choco install nodejs-lts -y</code></pre>
                  <p className="muted">The <code>-lts</code> (Long Term Support) version is the stable, recommended one.</p>
                </div>
              </li>
              <li>
                <span className="step-num">2</span>
                <div>
                  <p>Close and reopen PowerShell, then confirm:</p>
                  <pre><code>{`node -v
npm -v`}</code></pre>
                  <p className="muted">You should see version numbers for both. If you do, you&apos;re set.</p>
                </div>
              </li>
            </ol>

            <div className="note">
              <p className="note-title">Why this matters</p>
              <p>Node and npm are what let you run the site locally (<code>npm run dev</code>) and build it for publishing (<code>npm run build</code>). Vercel also uses them behind the scenes when it deploys your code. You only need to install them once.</p>
            </div>
          </section>

          <section id="domain-5" className="section">
            <p className="kicker">Section 5</p>
            <h2>Build a simple, no-regrets website</h2>
            <p>
              The aim is a small, professional site that tells patients who Jen is, what she offers, and how to get in touch. The safest and most maintainable way to do this is a <strong>front-end-only</strong> website: no server, no database, no login system to secure.
            </p>

            <h3>The recommended structure (no regrets)</h3>
            <ul>
              <li><strong>Vite + React + TypeScript.</strong> A modern, widely-used foundation. It&apos;s fast, well documented, and easy for any future developer (or tool) to work with. You are not locked in to a proprietary website builder.</li>
              <li><strong>Front-end only.</strong> No backend to manage. This keeps hosting free/cheap and removes a whole class of security and maintenance problems.</li>
              <li><strong>Contact via details or a Google Form.</strong> For a small private practice, list a phone number and email address, and/or link to a Google Form that writes responses into a Google Sheet. This gives you “form to spreadsheet” without building or securing your own backend. (More on this in Section 7.)</li>
              <li><strong>Deployable anywhere.</strong> Because it&apos;s a standard static site, you can host it on Vercel, Railway, Cloudflare Pages, or others. We recommend Vercel for ease.</li>
            </ul>

            <h3>Suggested pages / sections for a GP practice site</h3>
            <ul>
              <li><strong>Home</strong> &mdash; who Jen is, what the practice offers, and a clear call to action (book / enquire).</li>
              <li><strong>About</strong> &mdash; Jen&apos;s background, qualifications, GMC number, and approach.</li>
              <li><strong>Services &amp; fees</strong> &mdash; what&apos;s offered and transparent pricing.</li>
              <li><strong>Contact</strong> &mdash; email, phone, location/area, and a link to a Google Form for enquiries.</li>
              <li><strong>Privacy policy</strong> &mdash; a UK GDPR-compliant notice (see the prompt below).</li>
            </ul>

            <div className="note warn">
              <p className="note-title">Important: keep patient data off the website</p>
              <p>
                Do not collect clinical details through a custom-built form on the site. A simple mailto link or a Google Form (owned by your Google Workspace account, with appropriate settings) is a much safer starting point. The website itself should hold no patient data.
              </p>
            </div>

            <h3>A starter prompt to use in Open Code</h3>
            <p>
              Once your folder is set up (Section 2) and Node is installed (Section 4), open your project folder in a terminal, run <code>opencode</code>, and paste a prompt like the one below. Edit the bits in [square brackets] to fit the practice.
            </p>
            <div className="prompt-block">
              <p className="prompt-label">Template prompt (copy and adapt)</p>
              <pre><code>{`You are building a small, professional website for a UK-based private GP practice.

Build it using Vite + React + TypeScript. It must be a FRONT-END ONLY website (no backend, no database, no server-side code, no authentication).

Practice details:
- Doctor: [Dr Jennifer ...], General Practitioner
- Practice name: [Practice name]
- Location/area served: [Town/area]
- Contact email: [jen@yourdomain.co.uk]
- Phone: [phone number]
- Services: [e.g. private GP consultations, health checks, ...]
- Tone: calm, trustworthy, professional, warm

Pages/sections (single-page is fine, with clear navigation):
1. Home / hero with a clear "Get in touch" call to action
2. About Jen (background, qualifications, GMC number placeholder)
3. Services and fees (simple clear list)
4. Contact (show email and phone, and include a prominent button linking to this Google Form for enquiries: [GOOGLE FORM URL or "placeholder for now"])
5. Footer with a link to a Privacy Policy page/section

Design:
- Minimal, clean, lots of white space.
- Use Helvetica / system sans-serif fonts.
- A calm, muted colour palette suitable for healthcare (no harsh colours).
- Fully responsive (mobile and desktop).
- Accessible: good contrast, semantic HTML, clear headings.

Images:
- If images are needed, I will place them in the public/ folder. Use only images from public/ and reference them by path (e.g. /photo.jpg). Do not fetch images from the internet.
- (If I ask you to generate images, use a dedicated image model such as Nano Banana to create them, save them into public/, and then build the site around those assets.)

Privacy / compliance:
- Create a UK GDPR-compliant Privacy Policy page written in plain English, appropriate for a small private GP practice website that collects enquiries via email and/or a Google Form (no patient records stored on this website).
- Include clear placeholders I can edit: practice name, data controller name, contact email, ICO registration number, and how long enquiries are retained.
- Add a short cookie notice. Do not add analytics or tracking scripts.

Technical:
- Keep the code simple and easy to edit.
- Make sure \`npm run build\` succeeds.
- Add a short README telling me how to run, edit, and deploy the site.`}</code></pre>
            </div>

            <h3>How to run it locally</h3>
            <p>In your project folder, run:</p>
            <pre><code>{`npm install
npm run dev`}</code></pre>
            <p>
              Then open the address it shows (usually <code>http://localhost:5173</code>) in your browser. When you save changes, the page updates automatically. To build the production version, run <code>npm run build</code>.
            </p>

            <div className="note tip">
              <p className="note-title">On image generation</p>
              <p>
                If you want bespoke images (for example a calm hero image), generate them with a dedicated image model (such as <strong>Nano Banana</strong>), save the files into the <code>public/</code> folder of your project, and then tell Open Code: “use the images in <code>public/</code> as the assets for the site.” Keeping images in <code>public/</code> makes them easy to reference and deploy.
              </p>
            </div>
          </section>

          <section id="domain-6" className="section">
            <p className="kicker">Section 6</p>
            <h2>Deploy with Vercel and connect DNS</h2>
            <p>
              <strong>Vercel</strong> takes the code from your GitHub repository, builds it, and hosts it on a fast global network. For a front-end-only site it&apos;s free to start and very easy to use. Every time you push a change to GitHub, Vercel can automatically rebuild and publish it.
            </p>

            <h3>Publish the site</h3>
            <ol className="steps">
              <li>
                <span className="step-num">1</span>
                <div>
                  <p><strong>Create a Vercel account.</strong> Go to <a href="https://vercel.com/signup" target="_blank" rel="noreferrer">vercel.com/signup</a> and choose <em>Continue with GitHub</em>. This links the two accounts.</p>
                </div>
              </li>
              <li>
                <span className="step-num">2</span>
                <div>
                  <p><strong>Import your repository.</strong> Click <em>Add New… &rarr; Project</em>, find <code>doctor-jen-site</code>, and click <em>Import</em>. Grant Vercel access to that repository if asked (you can limit access to just that one repo).</p>
                </div>
              </li>
              <li>
                <span className="step-num">3</span>
                <div>
                  <p><strong>Check the build settings.</strong> Vercel usually detects Vite automatically. Confirm:</p>
                  <ul>
                    <li>Framework Preset: <code>Vite</code></li>
                    <li>Build Command: <code>npm run build</code></li>
                    <li>Output Directory: <code>dist</code></li>
                  </ul>
                  <p>Click <em>Deploy</em>. After a minute or two you&apos;ll get a live URL like <code>your-project.vercel.app</code>.</p>
                </div>
              </li>
            </ol>

            <h3>Connect your Cloudflare domain to Vercel</h3>
            <ol className="steps">
              <li>
                <span className="step-num">1</span>
                <div>
                  <p><strong>Add the domain in Vercel.</strong> In your Vercel project go to <em>Settings &rarr; Domains</em> and add your domain (e.g. <code>drjen.co.uk</code>) and also <code>www.drjen.co.uk</code>.</p>
                </div>
              </li>
              <li>
                <span className="step-num">2</span>
                <div>
                  <p><strong>Add the DNS records in Cloudflare.</strong> Vercel will show you the records it needs. In Cloudflare (<em>DNS &rarr; Records</em>) add them. Typically:</p>
                  <ul>
                    <li>An <code>A</code> record for <code>@</code> (the root domain) pointing to <code>76.76.21.21</code> (Vercel&apos;s IP &mdash; confirm the exact value Vercel shows you).</li>
                    <li>A <code>CNAME</code> record for <code>www</code> pointing to <code>cname.vercel-dns.com</code> (again, confirm in Vercel).</li>
                  </ul>
                </div>
              </li>
              <li>
                <span className="step-num">3</span>
                <div>
                  <p><strong>Use Cloudflare&apos;s proxy (the orange cloud).</strong> For these website records, keep the proxy <strong>on</strong> (orange cloud) so Cloudflare provides DDoS protection and hides Vercel&apos;s origin. Vercel may suggest “use Vercel nameservers” or disabling the proxy &mdash; you can ignore that. Cloudflare in front of Vercel works well; just make sure the records point to the values Vercel gives you.</p>
                </div>
              </li>
              <li>
                <span className="step-num">4</span>
                <div>
                  <p><strong>Set the SSL/TLS mode in Cloudflare.</strong> In Cloudflare go to <em>SSL/TLS</em> and set the mode to <strong>Full</strong> (or <strong>Full (strict)</strong>). Do <em>not</em> use “Flexible” &mdash; Flexible can cause redirect loops and leaves the connection between Cloudflare and Vercel unencrypted.</p>
                </div>
              </li>
              <li>
                <span className="step-num">5</span>
                <div>
                  <p><strong>Wait and verify.</strong> DNS changes can take a few minutes (occasionally a bit longer). Vercel will show a green tick when the domain is verified and the certificate is issued. Visit your domain over <code>https://</code> to confirm.</p>
                </div>
              </li>
            </ol>

            <div className="note">
              <p className="note-title">How updates work after this</p>
              <p>Once connected, the workflow is simple: edit the site (locally or with Open Code) &rarr; push to GitHub &rarr; Vercel automatically publishes the new version. No manual uploading.</p>
            </div>
          </section>

          <section id="domain-7" className="section">
            <p className="kicker">Section 7</p>
            <h2>Set up Google Workspace on your domain</h2>
            <p>
              <strong>Google Workspace</strong> gives you professional email addresses on your own domain (like <code>jen@yourdomain.co.uk</code>) plus Drive, Docs, Sheets and Calendar. For a small practice it&apos;s a practical base &mdash; but because you may handle patient information, it needs to be configured carefully.
            </p>

            <h3>Set up the account and email</h3>
            <ol className="steps">
              <li>
                <span className="step-num">1</span>
                <div>
                  <p><strong>Sign up for Google Workspace.</strong> Go to <a href="https://workspace.google.com" target="_blank" rel="noreferrer">workspace.google.com</a> and choose a Business plan. Use your domain (the one you registered in Section 1). You&apos;ll become the admin.</p>
                </div>
              </li>
              <li>
                <span className="step-num">2</span>
                <div>
                  <p><strong>Verify your domain.</strong> Google will ask you to prove you own the domain by adding a <code>TXT</code> record in Cloudflare DNS. Copy the record Google gives you, add it in Cloudflare (<em>DNS &rarr; Records</em>), and click verify in Google.</p>
                </div>
              </li>
              <li>
                <span className="step-num">3</span>
                <div>
                  <p><strong>Set up email (MX records).</strong> Google will provide a set of <code>MX</code> records. Add them in Cloudflare DNS exactly as shown. <strong>Important:</strong> set mail-related records to <em>DNS only</em> (grey cloud), not proxied. Remove any old MX records if present.</p>
                </div>
              </li>
              <li>
                <span className="step-num">4</span>
                <div>
                  <p><strong>Create the mailboxes.</strong> In the Google Admin console create users such as <code>jen@yourdomain.co.uk</code> and <code>ben@yourdomain.co.uk</code>. You can also create a group like <code>enquiries@yourdomain.co.uk</code> that forwards to Jen.</p>
                </div>
              </li>
              <li>
                <span className="step-num">5</span>
                <div>
                  <p><strong>Add SPF, DKIM and DMARC.</strong> These are DNS records that prove your emails are genuine and reduce spoofing. Google Workspace walks you through DKIM in the Admin console; you&apos;ll also add an SPF <code>TXT</code> record (typically <code>v=spf1 include:_spf.google.com ~all</code>) and a DMARC <code>TXT</code> record. These are worth doing on day one.</p>
                </div>
              </li>
            </ol>

            <h3>Configure it for privacy (important for a medical practice)</h3>
            <div className="note warn">
              <p className="note-title">Medical data needs extra care</p>
              <p>
                Patient information is special-category data under UK GDPR. A basic Workspace setup is not automatically “clinical-grade”. Take these steps, and consider getting advice from a data protection professional for your specific setup.
              </p>
            </div>
            <ul>
              <li><strong>Sign Google&apos;s data processing terms.</strong> In the Admin console, accept Google&apos;s Data Processing Amendment / Cloud Data Processing Addendum (Workspace includes this) so there is a proper processor agreement in place.</li>
              <li><strong>Turn on 2-step verification</strong> for all users and enforce it. This is the single most effective protection for email accounts.</li>
              <li><strong>Use strong access controls.</strong> Give each person their own account (no shared logins). Limit admin accounts to admin tasks only.</li>
              <li><strong>Control sharing.</strong> In Drive settings, restrict sharing so files are private by default and can only be shared deliberately. Disable public link sharing for folders that may hold patient material.</li>
              <li><strong>Turn off unnecessary data processing.</strong> In Admin console, review privacy/data settings and disable features you don&apos;t need. Keep data within the region/controls Google offers where appropriate.</li>
              <li><strong>Mobile devices.</strong> If email is used on phones, enable basic mobile device management and require a screen lock so a lost phone doesn&apos;t expose inboxes.</li>
              <li><strong>Decide what belongs in email.</strong> Avoid putting clinical details in email subject lines. For ongoing clinical communication, consider whether email is appropriate at all, or whether a dedicated clinical system is needed as the practice grows.</li>
              <li><strong>Register with the ICO</strong> (the UK data protection regulator) if you haven&apos;t already, and have a simple privacy notice explaining how you handle patient data.</li>
            </ul>

            <h3>Using Google Forms + Sheets as a simple enquiries “backend”</h3>
            <p>
              For website enquiries (not clinical records), a Google Form linked to a Google Sheet is a low-friction option: create a Form in your Workspace account, link responses to a Sheet, and put the Form link on your website&apos;s contact page. Keep the form to basic contact/enquiry details, make it clear it&apos;s not for emergencies, and store the responses in a controlled Drive folder.
            </p>
          </section>

          <section id="domain-8" className="section">
            <p className="kicker">Section 8</p>
            <h2>Helpful tools for a clinical practice</h2>
            <p>
              A few tools that can make day-to-day work easier, chosen with patient confidentiality in mind.
            </p>

            <div className="tool-card">
              <h3>Handy &mdash; voice transcription</h3>
              <p>
                <a href="https://handy.computer" target="_blank" rel="noreferrer">Handy</a> is a free, open-source speech-to-text app. You press a shortcut, speak, and it pastes clean text wherever your cursor is. It&apos;s useful for drafting notes, letters, and messages quickly.
              </p>
              <ul>
                <li><strong>Engine: Parakeet (recommended).</strong> In Handy&apos;s settings, choose the <strong>Parakeet</strong> engine for transcription. It&apos;s fast and accurate. If you find a model specifically tuned for medical terminology, that may be worth trying &mdash; but a good general model plus a quick proofread is usually the practical choice.</li>
                <li><strong>Runs locally = confidential.</strong> Parakeet can be downloaded and run <strong>entirely on your computer</strong>. That means audio/text does not need to be sent to a cloud service, which is vital when handling patient-related dictation. Confirm in Handy&apos;s settings that local/offline processing is selected.</li>
                <li><strong>Post-processing (text cleanup).</strong> Handy can optionally clean up the transcript (punctuation, filler words). If you use this feature, be aware that some cleanup modes may use a language model &mdash; for confidential work, prefer a local option.</li>
              </ul>
              <div className="note tip">
                <p className="note-title">If you have an Apple Silicon Mac</p>
                <p>
                  On a Mac with Apple Silicon (M-series) and unified memory, you can run a small language model entirely on-device to handle Handy&apos;s post-processing locally as well. This keeps the whole dictate &rarr; clean-text pipeline on the machine, with nothing sent to the cloud &mdash; a good fit for clinical confidentiality. (On Windows, Handy&apos;s local Parakeet transcription is the key win; check Handy&apos;s current docs for local post-processing options on Windows.)
                </p>
              </div>
            </div>

            <div className="tool-card">
              <h3>A few other sensible basics</h3>
              <ul>
                <li><strong>A password manager</strong> (e.g. 1Password, Bitwarden) for the Cloudflare, GitHub, Vercel, and Google admin accounts. Use unique, strong passwords everywhere.</li>
                <li><strong>Two-factor authentication</strong> on every account mentioned in this guide (you&apos;ll see this repeated &mdash; it really matters).</li>
                <li><strong>Regular backups awareness.</strong> Code is backed up on GitHub; documents live in Google Drive. Make sure you know how to recover access to the admin accounts (recovery codes stored safely).</li>
              </ul>
            </div>
          </section>

          <section id="domain-9" className="section">
            <p className="kicker">Section 9</p>
            <h2>A sensible structure for medical records</h2>
            <p>
              This is a practical, lightweight approach for a very small private practice. It is <strong>not</strong> a replacement for a proper clinical system, and it comes with real limits &mdash; read the caveats at the end of this section.
            </p>

            <div className="note warn">
              <p className="note-title">Recommendation: do not try to reverse-engineer an EPR</p>
              <p>
                Building or cobbling together your own electronic patient record system is risky. Clinical systems carry safety, data-protection, and (in some contexts) regulatory obligations. For a small caseload, a disciplined, well-controlled folder-and-document structure in Google Workspace is more honest and safer than a home-made “system”.
              </p>
            </div>

            <h3>A simple Google Workspace-based structure</h3>
            <ol className="steps">
              <li>
                <span className="step-num">1</span>
                <div>
                  <p><strong>Create a restricted “Practice Records” area.</strong> In Google Drive (under Jen&apos;s Workspace account), create a top-level Shared drive or a tightly controlled folder. Only Jen (and anyone strictly necessary) should have access. No public links, no “anyone in the organisation can find” sharing.</p>
                </div>
              </li>
              <li>
                <span className="step-num">2</span>
                <div>
                  <p><strong>One folder per patient.</strong> Use a consistent naming convention, for example:</p>
                  <pre><code>{`Patients/
  Surname_Firstname_DOB-YYYY-MM-DD/
    Clinical notes/
    Correspondence/
    Results and documents/
    Consent and admin/`}</code></pre>
                  <p className="muted">A consistent structure makes it much easier to find things and to hand over safely if needed.</p>
                </div>
              </li>
              <li>
                <span className="step-num">3</span>
                <div>
                  <p><strong>Keep a master patient index (demographics) with change history.</strong> Use a Google Sheet as a master index (one row per patient: name, DOB, contact details, NHS number if relevant, registration date, status). Google Sheets keeps version history (File &rarr; Version history), which gives you a basic audit trail of changes. Restrict access to this file tightly.</p>
                </div>
              </li>
              <li>
                <span className="step-num">4</span>
                <div>
                  <p><strong>Store clinical notes as documents inside the patient folder.</strong> A Google Doc per consultation (named by date, e.g. <code>2026-12-16-consultation-notes</code>) benefits from Drive&apos;s version history. Use a consistent template so notes are complete.</p>
                </div>
              </li>
              <li>
                <span className="step-num">5</span>
                <div>
                  <p><strong>Scanned documents.</strong> Scan letters/results into PDF and file them into the relevant patient folder with clear names (date + source + description). This becomes the single repository rather than paper piles.</p>
                </div>
              </li>
              <li>
                <span className="step-num">6</span>
                <div>
                  <p><strong>Access and retention.</strong> Use Jen&apos;s own account (not a shared login). Review who has access periodically. Define how long you keep records and how you&apos;ll handle deletion/retention in line with professional guidance.</p>
                </div>
              </li>
            </ol>

            <h3>Limits and when to move to a proper system</h3>
            <ul>
              <li><strong>Scale.</strong> This can work for a small caseload (say, up to a couple of hundred patients) if you are disciplined. Beyond that, it becomes error-prone and hard to search/audit properly.</li>
              <li><strong>Safety and audit.</strong> Google Drive is not a clinical system: it lacks clinical coding, prescribing safety, structured audit, and clinical decision support. It depends heavily on human discipline.</li>
              <li><strong>Regulatory/safety obligations.</strong> If you move toward deploying or configuring software that functions as a clinical system, be aware of standards such as <strong>DCB0129 / DCB0160</strong> (clinical risk management for health IT) and your wider UK GDPR / duty-of-care obligations. Don&apos;t build from scratch in ways that create safety or compliance pitfalls.</li>
              <li><strong>The right next step.</strong> If the practice grows, look at a reputable, purpose-built private-practice clinical system from an established vendor rather than extending a DIY setup. That&apos;s the point where a proper database-backed product earns its keep.</li>
            </ul>
          </section>

          <section id="evaluation" className="section">
            <p className="kicker">Evaluation</p>
            <h2>Is Open Code the better choice here? (vs. Claude Code)</h2>
            <p>
              Short answer: <strong>for this specific situation, Open Code is a sensible recommendation</strong> &mdash; with a few caveats. The two tools are more alike than different, and the “best” one depends on what you value most.
            </p>

            <div className="compare">
              <div className="compare-col">
                <h3>Where Open Code fits well</h3>
                <ul>
                  <li><strong>Free to start with Big Pickle.</strong> No subscription required to experiment and build a simple site. Low risk for a first project.</li>
                  <li><strong>Open and flexible.</strong> Not locked to one model vendor. You can swap models later if you want more capability.</li>
                  <li><strong>Good enough for this job.</strong> A front-end Vite/React site is a well-understood task. Big Pickle can comfortably handle scaffolding pages, editing copy, and fixing layout issues.</li>
                  <li><strong>Transparent, local workflow.</strong> Files sit in a normal folder on your machine, which makes the GitHub/Vercel workflow easy to understand.</li>
                </ul>
              </div>
              <div className="compare-col">
                <h3>Where Claude Code has the edge</h3>
                <ul>
                  <li><strong>Stronger models on hard tasks.</strong> Claude models (especially the larger ones) are often better at complex reasoning, tricky debugging, and large refactors. If the project grows complicated, that matters.</li>
                  <li><strong>Polish and consistency.</strong> Claude Code is a mature, tightly integrated product with a very reliable agent experience.</li>
                  <li><strong>Less setup friction around model choice.</strong> It works out of the box with a single, high-quality default &mdash; fewer decisions to make.</li>
                </ul>
              </div>
            </div>

            <h3>Practical recommendation</h3>
            <ul>
              <li><strong>Start with Open Code + Big Pickle</strong> for this website. The site is simple, the cost is zero, and it will teach the right fundamentals (files, git, deploy).</li>
              <li><strong>Be ready to switch tools, not workflows.</strong> Because the project is just a normal folder in Git, you can open the same project in Claude Code later if you ever need a stronger model. Nothing about this setup locks you in.</li>
              <li><strong>The real “no regrets” decision isn&apos;t the agent &mdash; it&apos;s the stack.</strong> Vite + React + TypeScript in a GitHub repo, deployed as a static front end, is portable across tools, hosts, and developers. That&apos;s the choice that protects you.</li>
            </ul>

            <div className="note">
              <p className="note-title">Bottom line</p>
              <p>
                Use Open Code to learn and to get the site live cheaply. Keep the code in GitHub. If you hit a wall on a harder problem, you can always bring in Claude Code (or a developer) against the exact same repository. You&apos;re not choosing a cage &mdash; you&apos;re choosing a starting point.
              </p>
            </div>
          </section>

          <footer className="footer">
            <p className="footer-brand">Ben &amp; Jen &middot; Practice website setup guide</p>
            <p className="footer-note">
              This guide is practical information, not legal or clinical compliance advice. For decisions about
              handling patient data, UK GDPR, or clinical safety, get advice appropriate to your specific practice.
            </p>
          </footer>
        </main>
      </div>
    </div>
  )
}

export default App
