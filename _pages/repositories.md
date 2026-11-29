---
layout: academic
permalink: /repositories/
title: Repositories
description: Code and repositories on GitHub.
nav: false
nav_order: 4
---

{% for user in site.data.repositories.github_users %}

[{{ user }} on GitHub](https://github.com/{{ user }}) · [Browse repositories](https://github.com/{{ user }}?tab=repositories)

{% endfor %}

{% if site.data.repositories.github_repos.size > 0 %}

<ul>
  {% for repo in site.data.repositories.github_repos %}
    <li><a href="https://github.com/{{ repo }}">{{ repo }}</a></li>
  {% endfor %}
</ul>
{% endif %}
