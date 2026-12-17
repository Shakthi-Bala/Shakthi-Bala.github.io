(() => {
  const root = document.querySelector("[data-project-portfolio]");
  if (!root) return;

  const cards = Array.from(root.querySelectorAll("[data-project-card]"));
  const buttons = Array.from(root.querySelectorAll("[data-project-topic]"));
  const search = root.querySelector("#project-search");
  const count = root.querySelector("[data-project-count]");
  const empty = root.querySelector("[data-project-empty]");
  const emptyMessage = root.querySelector("[data-project-empty-message]");
  const lensLinks = [...root.querySelectorAll("[data-project-lens]")];
  const lenses = new Map(JSON.parse(document.querySelector("#project-lens-data").textContent).map((lens) => [lens.id, lens]));
  const activeLensRow = root.querySelector("[data-active-lens-row]");
  const activeLensName = root.querySelector("[data-active-lens]");
  const libraryHeading = root.querySelector("#all-projects");
  const lensFromUrl = () => lenses.get(new URLSearchParams(location.search).get("lens"));
  let activeLens = lensFromUrl();
  let activeTopic = "all";

  const normalized = (value) => value.normalize("NFKC").toLocaleLowerCase().trim();
  const entries = cards.map((card) => ({
    card,
    slug: card.dataset.projectCard,
    topics: card.dataset.topics.split(/\s+/),
    search: normalized(card.dataset.search),
  }));

  const update = () => {
    const words = normalized(search.value).split(/\s+/).filter(Boolean);
    let visible = 0;
    entries.forEach((entry) => {
      const matchesTopic = activeTopic === "all" || entry.topics.includes(activeTopic);
      const matchesSearch = words.every((word) => entry.search.includes(word));
      const matchesLens = !activeLens || activeLens.projects.includes(entry.slug);
      entry.card.hidden = !(matchesTopic && matchesSearch && matchesLens);
      if (!entry.card.hidden) visible += 1;
    });
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.projectTopic === activeTopic)));
    lensLinks.forEach((link) => {
      if (link.dataset.projectLens === activeLens?.id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    activeLensRow.hidden = !activeLens;
    activeLensName.textContent = activeLens?.label ?? "";
    count.textContent = `Showing ${visible} of ${cards.length} projects`;
    emptyMessage.textContent = activeLens ? "No projects match this lens and the current filters." : "No projects match this search and topic.";
    empty.hidden = visible !== 0;
  };

  const clearLens = () => {
    if (!activeLens) return;
    const url = new URL(location.href);
    url.searchParams.delete("lens");
    history.pushState(null, "", url);
    activeLens = undefined;
  };

  lensLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (link.href !== location.href) history.pushState(null, "", link.href);
      activeLens = lensFromUrl();
      activeTopic = "all";
      search.value = "";
      update();
      libraryHeading.focus({ preventScroll: true });
      libraryHeading.scrollIntoView();
    });
  });
  window.addEventListener("popstate", () => {
    activeLens = lensFromUrl();
    activeTopic = "all";
    search.value = "";
    update();
  });
  root.querySelector("[data-project-lens-clear]").addEventListener("click", () => {
    clearLens();
    update();
    search.focus();
  });

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      activeTopic = button.dataset.projectTopic;
      update();
    });
  });
  search.addEventListener("input", update);
  root.querySelector("[data-project-reset]").addEventListener("click", () => {
    clearLens();
    activeTopic = "all";
    search.value = "";
    update();
    search.focus();
  });

  update();
  root.querySelector("[data-project-controls]").hidden = false;
})();
