---
layout: default
title: Home
permalink: /
---

{% assign selected = site.projects | where: "featured", true | sort: "featured_order" %}
<div class="editorial-home">
  <section class="home-hero" aria-labelledby="home-title">
    <div class="home-identity">
      <p class="edition-label"><span class="edition-dot" aria-hidden="true"></span> Robotics / Worcester Polytechnic Institute</p>
      <h1 id="home-title">Shakthibala<br><em>Sivagami</em><br class="home-name-break"> <em>Balamurugan.</em></h1>
      <p class="home-deck">I work on how robots see their surroundings, estimate motion, and learn from observations.</p>
    </div>
    <section class="home-flight" aria-labelledby="home-flight-title">
      <p class="edition-label"><span class="edition-dot" aria-hidden="true"></span> Flight test / PeAR Lab</p>
      <h2 id="home-flight-title">A 148&nbsp;g flapping-wing drone, flying in the dark.</h2>
      <figure class="home-flight-media">
        <video controls playsinline preload="metadata" width="1280" height="720" poster="{{ '/assets/projects/posters/flapper-flight.webp' | relative_url }}" aria-label="Flapping-wing drone taking off and flying across a dark lab">
          <source src="{{ '/assets/video/flapper-flight.webm' | relative_url }}" type="video/webm">
          <source src="{{ '/assets/video/flapper-flight.mp4' | relative_url }}" type="video/mp4">
          <a href="{{ '/assets/video/flapper-flight.mp4' | relative_url }}">Watch the flight video</a>
        </video>
        <figcaption><span>Lab flight test · Work in progress</span><a href="{{ '/assets/video/flapper-flight.mp4' | relative_url }}">View full size <span aria-hidden="true">↗</span></a></figcaption>
      </figure>
      <p class="home-flight-detail">I designed the 24&nbsp;g thermal&ndash;ultrasound sensing package and the depth model that runs onboard at 18&nbsp;Hz on a Raspberry Pi Zero&nbsp;2W.</p>
    </section>
    <div class="home-links">
      <div class="editorial-actions">
        <a class="text-action" href="#selected-work">Selected work <span aria-hidden="true">↘</span></a>
        <a href="#home-research">Research questions <span aria-hidden="true">↓</span></a>
        <a href="mailto:shakthibala2004@gmail.com">Email me <span aria-hidden="true">↗</span></a>
      </div>
      <p class="home-context"><a href="{{ '/about/' | relative_url }}#experience-pear-lab">Student researcher · PeAR Lab <span aria-hidden="true">↗</span></a></p>
    </div>
  </section>

  <section class="home-work" aria-labelledby="selected-work">
    <div class="editorial-section-heading"><h2 id="selected-work">Selected work<span class="section-count"> / 06</span></h2><a href="{{ '/work/' | relative_url }}">All projects <span aria-hidden="true">↗</span></a></div>
    <div class="home-work-grid">
      {% for project in selected %}
      {% assign preview = site.data.project_previews[project.slug] %}
      <article class="home-work-item" {% if preview.video %}data-video-scope{% endif %}>
        <a {% unless preview.video %}{% if preview.animation %}data-preview-hover{% endif %}{% endunless %} data-video-hover class="home-work-image" href="{{ project.url | relative_url }}" aria-label="Read {{ project.title | escape }}"><img src="{{ preview.poster | default: project.img | relative_url }}" {% unless preview.video %}data-preview-poster="{{ preview.poster | relative_url }}" data-preview-source="{{ preview.animation | relative_url }}"{% endunless %} alt="{{ preview.alt | default: project.media_alt | escape }}" width="{{ preview.width | default: project.media_width }}" height="{{ preview.height | default: project.media_height }}" loading="lazy">{% if preview.video %}<video class="card-preview-video" data-card-video data-video-src="{{ preview.video | relative_url }}" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" hidden></video>{% endif %}<span class="preview-cue" data-preview-cue aria-hidden="true" hidden><span>▶</span> Preview</span></a>
        <div class="card-preview-caption"><p class="preview-caption">{{ preview.label }}</p>{% if preview.video %}<button type="button" class="card-preview-toggle" data-video-toggle aria-pressed="false" aria-label="Play preview: {{ project.title | escape }}" hidden>Play preview</button>{% elsif preview.animation %}<button type="button" class="card-preview-toggle" data-preview-toggle aria-pressed="false" aria-label="Play workflow preview: {{ project.title | escape }}" hidden>Play workflow</button>{% endif %}</div>
        <div class="work-index"><span>{{ forloop.index | prepend: '0' }} / {{ project.featured_area }}</span><span aria-hidden="true">↗</span></div>
        <h3><a href="{{ project.url | relative_url }}">{{ project.title }}</a></h3>
        <p>{{ project.featured_summary }}</p>
        <dl class="project-card-evidence">
          <div class="project-card-result"><dt>Result</dt><dd>{{ project.card_result | default: project.highlight | escape }}</dd></div>
          {% if project.card_scope %}<div><dt>Scope</dt><dd>{{ project.card_scope | escape }}</dd></div>{% endif %}
          {% if project.card_caveat %}<div><dt>Caveat</dt><dd>{{ project.card_caveat | escape }}</dd></div>{% endif %}
        </dl>
        <p class="card-tech-stack">{{ project.card_stack | escape }}</p>
        <div class="card-code-links"><a href="{{ project.url | relative_url }}">Write-up <span aria-hidden="true">↗</span><span class="sr-only">: {{ project.title }}</span></a><a href="{{ project.github }}" target="_blank" rel="noopener noreferrer">Code <span aria-hidden="true">↗</span><span class="sr-only">: {{ project.title }}</span></a>{% if project.demo_anchor %}<a href="{{ project.url | relative_url }}#{{ project.demo_anchor }}">Demo <span aria-hidden="true">↗</span><span class="sr-only">: {{ project.title }}</span></a>{% endif %}</div>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="home-thesis" aria-labelledby="home-thesis-title">
    <div>
      <p class="edition-label">Current research / PeAR Lab</p>
      <h2 id="home-thesis-title">Thesis preview</h2>
      <p>A preview of my ongoing, unpublished thesis work at PeAR Lab.</p>
      <a class="text-action" href="{{ '/projects/coded-aperture-thesis/' | relative_url }}">Thesis project <span aria-hidden="true">↗</span></a>
    </div>
    <figure class="home-thesis-media">
      <video controls playsinline preload="none" width="1920" height="1080" poster="{{ '/assets/projects/posters/thesis-preview.webp' | relative_url }}" aria-label="Preview of ongoing thesis work">
        <source src="{{ '/assets/video/thesis-preview.mp4' | relative_url }}" type="video/mp4">
        <a href="{{ '/assets/video/thesis-preview.mp4' | relative_url }}">Watch the thesis preview</a>
      </video>
    </figure>
  </section>

  <section class="home-research" aria-labelledby="home-research">
    <div class="editorial-section-heading"><h2 id="home-research">Questions behind the work</h2><a href="{{ '/research/' | relative_url }}">Research &amp; experience <span aria-hidden="true">↗</span></a></div>
    <div class="home-question-grid">
      {% for question in site.data.research_questions %}
      <article class="home-question"><p class="edition-label">{{ forloop.index | prepend: '0' }} / Research question</p><h3>{{ question.question }}</h3><p>{{ question.context }}</p><a class="text-action" href="{{ question.project | relative_url }}">{{ question.evidence }} <span aria-hidden="true">↗</span></a></article>
      {% endfor %}
    </div>
  </section>

  <section class="home-notes" aria-labelledby="home-writing">
    <div class="editorial-section-heading"><h2 id="home-writing">From the notebook</h2><a href="{{ '/writing/' | relative_url }}">All writing <span aria-hidden="true">↗</span></a></div>
    {% for post in site.posts limit: 2 %}
    <article class="note-row"><span class="note-date">{{ post.date | date: "%b %Y" }}</span><h3><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3><span class="note-kind">Technical note <span aria-hidden="true">↗</span></span></article>
    {% endfor %}
  </section>

  <section class="home-personal" aria-labelledby="beyond-work">
    <img src="{{ '/assets/img/shakthibala-headshot.png' | relative_url }}" alt="Shakthibala Sivagami Balamurugan" loading="lazy" width="160" height="200">
    <div><p class="edition-label">Outside robotics</p><h2 id="beyond-work">A few other interests.</h2><p>Photography, chess, books, and films with a good plot. </p><div class="home-personal-links"><a class="text-action" href="{{ '/photography/' | relative_url }}">View photographs <span aria-hidden="true">↗</span></a><a class="text-action" href="{{ '/about/' | relative_url }}">More about me <span aria-hidden="true">↗</span></a></div></div>
  </section>
  <section class="contact-end" aria-labelledby="home-contact"><p class="edition-label" id="home-contact">Contact</p><a class="contact-address" href="mailto:shakthibala2004@gmail.com">shakthibala2004@gmail.com <span aria-hidden="true">↗</span></a><div class="contact-elsewhere"><a href="https://github.com/Shakthi-Bala">GitHub ↗</a><a href="https://www.linkedin.com/in/shakthi-bala/">LinkedIn ↗</a></div></section>
</div>

<script src="{{ "/assets/js/card-videos.js" | relative_url }}?v=preview-cue-1" defer></script>

<script src="{{ "/assets/js/project-previews.js" | relative_url }}?v=preview-cue-1" defer></script>
