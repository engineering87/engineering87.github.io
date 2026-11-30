<div align="center">

<a href="https://engineering87.github.io/"><img src="assets/readme/banner.svg" alt="Francesco Del Re's Blog — Software architecture, distributed systems, .NET and AI engineering" width="100%" /></a>

<br />

<a href="https://engineering87.github.io/"><img src="https://img.shields.io/badge/Read%20the%20blog-2A7AE2?style=for-the-badge&logo=githubpages&logoColor=white" alt="Read the blog" /></a>
<a href="https://engineering87.github.io/feed.xml"><img src="https://img.shields.io/badge/RSS-FFA500?style=for-the-badge&logo=rss&logoColor=white" alt="RSS feed" /></a>
<a href="https://www.linkedin.com/in/francesco-delre/"><img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
<a href="https://github.com/engineering87"><img src="https://img.shields.io/badge/GitHub-24292E?style=for-the-badge&logo=github&logoColor=white" alt="GitHub profile" /></a>

<img src="https://img.shields.io/website?url=https%3A%2F%2Fengineering87.github.io%2F&style=flat-square&label=site" alt="Site status" />
<img src="https://img.shields.io/github/last-commit/engineering87/engineering87.github.io?style=flat-square&label=last%20update" alt="Last update" />
<img src="https://img.shields.io/badge/built%20with-Jekyll-CC0000?style=flat-square&logo=jekyll&logoColor=white" alt="Built with Jekyll" />
<img src="https://img.shields.io/badge/CSP-strict%20script--src-2EA44F?style=flat-square" alt="Strict Content Security Policy" />
<img src="https://img.shields.io/badge/analytics-opt--in%20only-2EA44F?style=flat-square" alt="Opt-in analytics" />

</div>

---

## 👋 About this blog

This is the source of **[engineering87.github.io](https://engineering87.github.io/)**, the personal technical blog of **Francesco Del Re**: Executive Program Manager, software architect, and Apress author.

The articles come from real work modernizing large-scale systems in the Italian Public Administration. They focus on **architecture patterns, resilient distributed systems, .NET engineering and AI agents**, always with the trade-offs and the code, not only the theory.

## 📚 Start here

A selection of articles, grouped by theme. The full list is in the **[Blog Archive](https://engineering87.github.io/archive.html)**.

<table>
<tr>
<td width="50%" valign="top">

### 🤖 AI engineering
- [Pick the model by token profile, not by benchmarks alone](https://engineering87.github.io/2026/09/07/model-selection.html)
- [Anatomy of an AI Agent: Building One That Does Not Drift](https://engineering87.github.io/2026/06/08/anatomy-agent.html)
- [When AI Builds Itself: Recursive Self-Improvement and the Problem of Drift](https://engineering87.github.io/2026/06/07/ai-rsi.html)

### 🏛️ Architecture
- [Cell-Based Architecture: pragmatic isolation at scale](https://engineering87.github.io/2026/02/18/cellbased-architecture.html)
- [The Pragmatic Power of Modular Monoliths in .NET](https://engineering87.github.io/2025/08/11/modular-monolith.html)
- [Hexagonal Architecture with .NET](https://engineering87.github.io/2025/07/19/exagonal-architecture.html)
- [Mastering CQRS in .NET: A Practical Guide](https://engineering87.github.io/2025/01/05/mastering-cqrs.html)

### 🇮🇹 Public Administration & interoperability
- [Building a Graph of PDND E-Services](https://engineering87.github.io/2026/04/26/pdnd-graph.html)
- [Medallion Architecture for PDND Interoperability Data](https://engineering87.github.io/2026/01/18/medallion-architecture.html)
- [Interoperability in Enterprise Systems: Integration Patterns](https://engineering87.github.io/2025/12/23/tnteroperability-enterprise-systems.html)

</td>
<td width="50%" valign="top">

### 🛡️ Resilience & distributed systems
- [Breaking Things on Purpose: Chaos Engineering in .NET](https://engineering87.github.io/2026/05/29/chaos-engineering.html)
- [Building Resilient Distributed Systems with MassTransit](https://engineering87.github.io/2025/09/07/mass-transit.html)
- [Implementing the Outbox Pattern in C#](https://engineering87.github.io/2025/05/15/outbox-pattern.html)
- [Health Checks in Microservices: Readiness, Liveness, Startup](https://engineering87.github.io/2025/06/15/health-checks.html)
- [Transient Error Handling in Distributed Systems](https://engineering87.github.io/2024/09/09/transient-error-handling.html)

### ⚙️ .NET engineering
- [Software Transactional Memory in .NET](https://engineering87.github.io/2026/06/03/stm-dotnet.html)
- [Benchmarking in .NET: Measuring What Really Matters](https://engineering87.github.io/2025/11/02/benchmarking-dotnet.html)
- [Innovations in Caching: Microsoft HybridCache](https://engineering87.github.io/2025/03/30/hybrid-cache.html)
- [Reverse Proxy with Microsoft's YARP](https://engineering87.github.io/2025/03/11/reverse-proxy.html)

### 🌐 API design
- [Designing High-Quality Public APIs](https://engineering87.github.io/2025/10/12/high-quality-api.html)
- [Ensuring Idempotency in REST APIs](https://engineering87.github.io/2024/09/26/rest-idempotency.html)
- [Rate Limiting in .NET APIs](https://engineering87.github.io/2025/01/19/api-rate-limiting.html)

</td>
</tr>
</table>

> 💡 Prefer a feed reader? Subscribe via **[RSS](https://engineering87.github.io/feed.xml)**.

## 🧰 Under the hood

A deliberately simple static site: no backend, no database, no build pipeline to maintain.

| Layer | Technology |
|---|---|
| Hosting | [GitHub Pages](https://pages.github.com/), built automatically on every push to `main` |
| Generator | [Jekyll](https://jekyllrb.com/) with the [minima](https://github.com/jekyll/minima) theme, plus `jekyll-feed` and `jekyll-sitemap` |
| Code highlighting | [highlight.js](https://highlightjs.org/) 11, with an SSMS-style theme for T-SQL |
| Diagrams | [Mermaid](https://mermaid.js.org/) 10, loaded only on pages that contain a diagram |
| Math | [KaTeX](https://katex.org/) |
| Dark mode | [Dark Reader](https://darkreader.org/), following the system preference |

Every script, style sheet and font is **served from this repository**. No CDN is involved.

## 🔒 Security & privacy

Even a static blog deserves a careful setup:

- **Strict Content Security Policy.** All JavaScript lives in [`js/`](js/), with no inline scripts and no `onclick` handlers. `script-src` allows only the site itself and Google Analytics (see [`_includes/head.html`](_includes/head.html)).
- **No third-party code by default.** Libraries are self-hosted and pinned to exact versions, so nothing outside this repository runs on the page and no CDN sees visitors' IP addresses.
- **Opt-in analytics.** Google Analytics loads **only after** the visitor clicks *Accept*. *Reject* and the ✕ button have the same weight, and the choice can be changed at any time ([`js/consent.js`](js/consent.js)). This follows the Italian DPA (Garante) cookie guidelines.
- **Transparent policy.** What is processed, by whom, and for how long is described in the [Privacy & cookie policy](https://engineering87.github.io/privacy.html).

## 🗂️ Repository structure

```text
.
├── _config.yml          # site settings: title, navigation, plugins, analytics ID
├── _posts/              # articles, one Markdown file per post
├── _includes/           # head (CSP, scripts), footer, share buttons
├── _layouts/            # post and home layouts (previews, reading time)
├── assets/img/          # images used in the articles
├── css/override.css     # theme overrides and cookie banner styles
├── js/                  # site.js, consent.js and self-hosted libraries
├── aboutme.md           # About me
├── archive.md           # Blog Archive, by topic and by year
├── contact.md           # Contact
├── privacy.md           # Privacy & cookie policy
└── 404.html             # custom "page not found" page
```

## ✍️ Writing a new post

1. Create `_posts/YYYY-MM-DD-short-slug.md`. The date and slug become the URL: `/YYYY/MM/DD/short-slug.html`. Avoid spaces in the file name.
2. Start the file with a small front matter that lists the post's topics, then a `# Title` heading, which becomes the post title:

   ```markdown
   ---
   tags: ["API Design", ".NET"]
   ---

   # Designing High-Quality Public APIs
   ```

   Reuse the existing topics so the archive and the home page group the post correctly: `.NET`, `AI`, `API Design`, `Architecture`, `Distributed Systems`, `Engineering Practices`, `Public Administration`, `Resilience`. A post without tags ends up under "Other".

3. Use fenced code blocks with a language (` ```csharp `, ` ```sql `…) for syntax highlighting, and `<pre class="mermaid">…</pre>` for diagrams.
4. Put images in `assets/img/<post-slug>/` and reference them with absolute paths (`/assets/img/...`). Link previews on LinkedIn, X and Slack use `assets/img/social-card.png` by default. A post can set its own `image: /assets/img/<post-slug>/cover.png` (1200×630) in front matter.
5. Push to `main`: GitHub Pages publishes the post within a minute or two.

## 💻 Run it locally

You need [Ruby](https://www.ruby-lang.org/) and Bundler. The `github-pages` gem installs the same Jekyll version and plugins that GitHub uses:

```bash
bundle init
bundle add github-pages --group jekyll_plugins
bundle exec jekyll serve --livereload
```

Then open <http://localhost:4000>. Analytics, the cookie banner and Dark Reader are enabled only in production builds. To see them locally, prefix the command with `JEKYLL_ENV=production`.

> The generated `Gemfile` and `Gemfile.lock` are only for local previews and are not needed by GitHub Pages.

## 🙏 Credits

- Started from Chad Baldwin's [simple-blog-bootstrap](https://github.com/chadbaldwin/simple-blog-bootstrap) template.
- Built on [Jekyll](https://jekyllrb.com/) and the [minima](https://github.com/jekyll/minima) theme.
- Self-hosted libraries keep their own licenses: highlight.js (BSD-3-Clause), KaTeX (MIT), Mermaid (MIT), Dark Reader (MIT).

## 📬 Contact

Questions, feedback, or a topic you'd like to see covered? Reach out via the **[Contact page](https://engineering87.github.io/contact.html)** or on **[LinkedIn](https://www.linkedin.com/in/francesco-delre/)**.

The articles are © Francesco Del Re. If you'd like to republish or translate one, please get in touch first.

<div align="center">
<sub>If you find an article useful, sharing it is the best way to say thanks. ⭐</sub>
</div>
