---
layout: page
title: Blog Archive
---

{%- assign tags = site.tags | sort -%}

<p class="archive-intro">
  All {{ site.posts.size }} articles, by topic and by year. An article can belong to more than one topic.
</p>

<nav class="tag-cloud" aria-label="Topics">
  {%- for tag in tags %}
  <a class="tag-chip" href="#{{ tag[0] | slugify }}">{{ tag[0] }} <span class="tag-chip__count">{{ tag[1].size }}</span></a>
  {%- endfor %}
</nav>

<h2>By topic</h2>

{% for tag in tags %}
<section class="archive-group">
  <h3 id="{{ tag[0] | slugify }}">{{ tag[0] }}</h3>
  <ul class="archive-list">
    {%- for post in tag[1] %}
    <li>
      <span class="archive-list__date">{{ post.date | date: "%b %Y" }}</span>
      <a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a>
    </li>
    {%- endfor %}
  </ul>
</section>
{% endfor %}

<h2 id="by-year">By year</h2>

{%- assign years = site.posts | group_by_exp: "post", "post.date | date: '%Y'" -%}
{% for year in years %}
<section class="archive-group">
  <h3 id="year-{{ year.name }}">{{ year.name }} <span class="archive-group__count">· {{ year.items.size }} articles</span></h3>
  <ul class="archive-list">
    {%- for post in year.items %}
    <li>
      <span class="archive-list__date">{{ post.date | date: "%b %-d" }}</span>
      <a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a>
    </li>
    {%- endfor %}
  </ul>
</section>
{% endfor %}
