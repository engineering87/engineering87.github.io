---
layout: home
---

<p class="about-lead">
  Practical articles on <strong>software architecture</strong>, <strong>resilient distributed systems</strong>, <strong>.NET</strong> and <strong>AI engineering</strong>, from real work modernizing large-scale systems of the Italian Public Administration. Always with the trade-offs and the code, not only the theory.
</p>

<p>
  I am Francesco Del Re, Executive Program Manager and software architect. <a href="{{ "/aboutme.html" | relative_url }}">More about me</a>.
</p>

<div class="home-book">
  <a href="{{ "/aboutme.html" | relative_url }}#my-book"><img class="home-book__cover" src="/assets/img/about/book-cover.jpg" alt="Cover of Designing Self-Healing Systems with .NET" width="72" height="110"></a>
  <div>
    <p class="home-book__label">New book · Apress (Springer Nature), 2026</p>
    <p class="home-book__title"><a href="{{ "/aboutme.html" | relative_url }}#my-book">Designing Self-Healing Systems with .NET</a></p>
    <p class="home-book__text">How to build .NET systems that detect their own failures, recover automatically, and verify that the recovery worked.</p>
  </div>
</div>

<nav class="tag-cloud" aria-label="Topics">
  {%- assign tags = site.tags | sort -%}
  {%- for tag in tags %}
  <a class="tag-chip" href="{{ "/archive.html" | relative_url }}#{{ tag[0] | slugify }}">{{ tag[0] }} <span class="tag-chip__count">{{ tag[1].size }}</span></a>
  {%- endfor %}
</nav>
