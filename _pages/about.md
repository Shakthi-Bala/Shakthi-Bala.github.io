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
      <h1 id="home-title">Shakthibala<br><em>Sivagami</em><br><em>Balamurugan.</em></h1>
      <p class="home-deck">I work on how robots see their surroundings, estimate motion, and learn from observations.</p>
      <p class="home-role-statement">{{ site.data.career_interests.home_statement }}</p>

      <div class="editorial-actions">
        <a class="text-action" href="#selected-work">Selected work <span aria-hidden="true">↘</span></a>
        <a href="#home-research">Research questions <span aria-hidden="true">↓</span></a>
        <a href="mailto:shakthibala2004@gmail.com">Email me <span aria-hidden="true">↗</span></a>
      </div>
      <p class="home-context">Robotics graduate student at WPI.<br><a href="{{ '/about/' | relative_url }}#experience-pear-lab">Student researcher · PeAR Lab <span aria-hidden="true">↗</span></a></p>
      <div class="career-availability" aria-label="Availability"><p><strong>{{ site.data.career_interests.availability.seeking }}</strong></p><p>Expected graduation: {{ site.data.career_interests.availability.graduation }}{% if site.data.career_interests.availability.start != empty %}<br>{{ site.data.career_interests.availability.start }}{% endif %}</p></div>
    </div>
    <figure class="hero-experiment" data-video-scope>
      <svg class="hero-traces" viewBox="0 0 600 140" fill="none" aria-hidden="true" focusable="false">
        <path class="hero-trace-path" d="M205 118L284 99L355 91L423 57L490 39L565 47"/>
        <path class="hero-trace-guide" d="M275 99H293M284 90V108M414 57H432M423 48V66"/>
        <g class="hero-trace-points"><circle cx="284" cy="99" r="2.5"/><circle cx="355" cy="91" r="2.5"/><circle cx="423" cy="57" r="2.5"/><circle cx="490" cy="39" r="2.5"/></g>
      </svg>
      <div class="experiment-caption"><span>Current research</span><span>Thesis / In progress</span></div>
      <a class="hero-preview-media" data-video-hover href="{{ '/assets/video/thesis-preview.mp4' | relative_url }}" aria-label="Watch ongoing thesis video at full size">
        <img src="{{ '/assets/projects/posters/thesis-preview.webp' | relative_url }}" alt="Video still from ongoing thesis work" width="960" height="540" fetchpriority="high">
        <video class="card-preview-video" data-card-video data-video-src="{{ '/assets/video/thesis-preview.mp4' | relative_url }}" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" hidden></video>
        <span class="preview-cue" data-preview-cue aria-hidden="true" hidden><span>▶</span> Preview</span>
      </a>
      <figcaption>
        <span>Ongoing thesis work</span>
        <button type="button" class="card-preview-toggle" data-video-toggle aria-pressed="false" aria-label="Play preview: Ongoing thesis work" hidden>Play preview</button>
        <a href="{{ '/assets/video/thesis-preview.mp4' | relative_url }}">View full size <span aria-hidden="true">↗</span></a>
      </figcaption>
      <p class="preview-caption">Work in progress · Unpublished</p>
    </figure>

  </section>

  <section class="home-flight" aria-labelledby="home-flight-title">
    <div class="home-flight-text">
      <p class="edition-label"><span class="edition-dot" aria-hidden="true"></span> Flight test / PeAR Lab</p>
      <h2 id="home-flight-title">A 148&nbsp;g flapping-wing drone, flying in the dark.</h2>
      <p>I designed its 24&nbsp;g thermal&ndash;ultrasound sensing package for flight in smoke, snow and darkness, and the fusion depth model that runs onboard at 18&nbsp;Hz on a Raspberry Pi Zero&nbsp;2W.</p>
      <a class="text-action" href="{{ '/about/' | relative_url }}#experience-pear-lab">PeAR Lab research <span aria-hidden="true">↗</span></a>
    </div>
    <figure class="home-flight-media">
      <video data-flight-video autoplay muted loop playsinline preload="metadata" width="1280" height="720" poster="{{ '/assets/projects/posters/flapper-flight.webp' | relative_url }}" aria-label="Flapping-wing drone taking off and flying across a dark lab">
        <source src="{{ '/assets/video/flapper-flight.webm' | relative_url }}" type="video/webm">
        <source src="{{ '/assets/video/flapper-flight.mp4' | relative_url }}" type="video/mp4">
      </video>
      <figcaption><span>Lab flight test · Work in progress</span><a href="{{ '/assets/video/flapper-flight.mp4' | relative_url }}">View full size <span aria-hidden="true">↗</span></a></figcaption>
    </figure>
  </section>
  <script>
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll("[data-flight-video]").forEach(function (v) { v.removeAttribute("autoplay"); v.pause(); v.controls = true; });
    }
  </script>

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
        <div class="home-work-evidence"><p class="home-work-outcome">{{ project.card_result | escape }}</p><p class="home-work-conditions">{{ project.card_conditions | escape }}</p></div>
        <p class="card-tech-stack">{{ project.card_stack | escape }}</p>
        <div class="card-code-links"><a href="{{ project.url | relative_url }}">Write-up <span aria-hidden="true">↗</span><span class="sr-only">: {{ project.title }}</span></a><a href="{{ project.github }}" target="_blank" rel="noopener noreferrer">Code <span aria-hidden="true">↗</span><span class="sr-only">: {{ project.title }}</span></a>{% if project.demo_anchor %}<a href="{{ project.url | relative_url }}#{{ project.demo_anchor }}">Demo <span aria-hidden="true">↗</span><span class="sr-only">: {{ project.title }}</span></a>{% endif %}</div>
      </article>
      {% endfor %}
    </div>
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
