---
layout: academic
permalink: /publications/
title: Publications
description: Research publications by Da Li on human reconstruction and 3D point cloud analysis.
publication_search: true
nav: true
nav_order: 2
---

<div class="publications">
  {% bibliography --template publication %}
</div>
{% if site.bib_search %}
  <p id="bibsearch-empty" role="status" hidden>No publications match your search.</p>
{% endif %}
