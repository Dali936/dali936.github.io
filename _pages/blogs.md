---
layout: academic
title: Blogs
permalink: /blogs/
---

{% assign posts = site.blogs | sort: 'date' | reverse %}
{% if posts.size > 0 %}

<ul class="blog-list">
  {% for post in posts %}
    <li>
      <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: '%b %-d, %Y' }}</time>
      <a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a>
    </li>
  {% endfor %}
</ul>
{% else %}
<p>No posts yet.</p>
{% endif %}
