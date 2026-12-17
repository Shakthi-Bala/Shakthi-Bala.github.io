const { test, expect } = require("@playwright/test");

const selected = ["stereo-vio", "swarm-drone-show", "occupancy-world-model", "rovesciata", "deep-vio", "gap-navigation"];
const libraryCount = 26;
const projectPath = (baseURL) => `${baseURL.replace(/\/$/, "")}/work/`;

test("selected work contains exactly the six chosen projects", async ({ page, baseURL }) => {
  await page.goto(projectPath(baseURL));
  const featured = page.locator(".portfolio-featured-card");
  await expect(featured).toHaveCount(6);
  const links = await featured.locator("h3 a").evaluateAll((items) => items.map((item) => item.getAttribute("href")));
  expect(links.map((link) => link.split("/").filter(Boolean).pop())).toEqual(selected);
  await expect(page.locator("[data-project-card]")).toHaveCount(libraryCount);
  await expect(page.locator("#library-imitation-learning")).toBeVisible();
  await expect(page.locator("#library-okami-rl")).toBeVisible();
});

test("project lenses show curated results and compose with library filters", async ({ page, baseURL }) => {
  await page.goto(projectPath(baseURL));
  const lenses = page.getByRole("navigation", { name: "Browse by interest" });
  const visible = page.locator("[data-project-card]:visible");
  const vio = lenses.getByRole("link", { name: /^VIO & aerial robotics/ });
  await vio.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\?lens=vio-mav#all-projects$/);
  await expect(vio).toHaveAttribute("aria-current", "true");
  await expect(page.getByRole("heading", { name: "All projects", exact: true })).toBeFocused();
  await expect(visible).toHaveCount(6);
  await expect(page.locator("#library-stereo-vio")).toBeVisible();
  const flight = lenses.getByRole("link", { name: /Watch the lab flight/ });
  await expect(flight).toHaveAttribute("href", /\/#home-flight-title$/);

  await lenses.getByRole("link", { name: /^World models & RL/ }).click();
  await expect(visible).toHaveCount(6);
  await expect(page.locator("#library-occupancy-world-model")).toBeVisible();
  const topics = page.getByRole("group", { name: "Filter projects by topic" });
  await topics.getByRole("button", { name: "Manipulation", exact: true }).click();
  await expect(visible).toHaveCount(2);
  await page.getByRole("searchbox").fill("residual sac");
  await expect(visible).toHaveCount(1);
  await expect(visible.locator("h3")).toContainText("Residual SAC");

  await lenses.getByRole("link", { name: /^Robotics software & systems/ }).click();
  await expect(visible).toHaveCount(5);
  await expect(page.locator("#library-devresearchflow")).toBeVisible();
  await page.reload();
  await expect(visible).toHaveCount(5);
  await page.getByRole("button", { name: "Clear lens", exact: true }).click();
  await expect(visible).toHaveCount(libraryCount);
  await expect(page).not.toHaveURL(/\?lens=/);
  await page.goBack();
  await expect(visible).toHaveCount(5);
  await page.getByRole("searchbox").fill("unmatchable phrase");
  await expect(page.getByText("No projects match this lens and the current filters.")).toBeVisible();
  await page.getByRole("button", { name: "Show all projects", exact: true }).click();
  await expect(visible).toHaveCount(libraryCount);
});

test("featured metrics separate results, scope, and caveats on home and Projects", async ({ page, baseURL }) => {
  for (const route of ["/", "/work/"]) {
    await page.goto(`${baseURL.replace(/\/$/, "")}${route}`, { waitUntil: "domcontentloaded" });
    const evidence = page.locator(".project-card-evidence");
    await expect(evidence).toHaveCount(6);
    for (const card of await evidence.all()) {
      await expect(card.locator("dt")).toHaveText(["Result", "Scope", "Caveat"]);
    }
    const stereo = evidence.filter({ hasText: "0.156 m" });
    await expect(stereo.locator("dd").last()).toHaveText("Settings selected on the same EuRoC sequences.");
  }
});

test("topic filters preserve selected work and support keyboard activation", async ({ page, baseURL }) => {
  await page.goto(projectPath(baseURL));
  const visible = page.locator("[data-project-card]:visible");
  const topics = page.getByRole("group", { name: "Filter projects by topic" });
  await topics.getByRole("button", { name: "Manipulation", exact: true }).click();
  await expect(visible).toHaveCount(4);
  await expect(page.getByRole("status")).toHaveText(`Showing 4 of ${libraryCount} projects`);
  await expect(page.locator(".portfolio-featured-card:visible")).toHaveCount(6);
  const research = topics.getByRole("button", { name: "Research tools", exact: true });
  await research.focus();
  await page.keyboard.press("Enter");
  await expect(research).toHaveAttribute("aria-pressed", "true");
  await expect(visible).toHaveCount(1);
  await expect(visible.locator("h3")).toHaveText("DevResearchFlow");
  await topics.getByRole("button", { name: "All work", exact: true }).click();
  await expect(visible).toHaveCount(libraryCount);
});

test("search combines with the topic and recovers from an empty result", async ({ page, baseURL }) => {
  await page.goto(projectPath(baseURL));
  const search = page.getByRole("searchbox", { name: "Find a project" });
  const visible = page.locator("[data-project-card]:visible");
  await search.fill("c++17");
  await expect(visible).toHaveCount(1);
  await expect(visible.locator("h3")).toHaveText("Stereo Visual-Inertial Odometry");
  await page.getByRole("button", { name: "Manipulation", exact: true }).click();
  await expect(visible).toHaveCount(0);
  await expect(page.getByText("No projects match this search and topic.")).toBeVisible();
  await page.getByRole("button", { name: "Show all projects", exact: true }).click();
  await expect(search).toHaveValue("");
  await expect(search).toBeFocused();
  await expect(visible).toHaveCount(libraryCount);
});

test("new learning projects are searchable and link to their demos", async ({ page, baseURL }) => {
  await page.goto(projectPath(baseURL));
  await page.getByRole("button", { name: "Learning", exact: true }).click();
  const search = page.getByRole("searchbox", { name: "Find a project" });
  const result = page.locator("[data-project-card]:visible");

  await search.fill("rovesciata");
  await expect(result).toHaveCount(1);
  await result.getByRole("button", { name: /Play preview/ }).click();
  await expect(result.locator("img")).toHaveAttribute("src", /\/previews\/rovesciata\.webp$/);
  await expect(result.getByRole("link", { name: /^Demo/ })).toHaveAttribute("href", /\/rovesciata\/#project-demo$/);

  await search.fill("okami-rl");
  await expect(result).toHaveCount(1);
  await result.getByRole("button", { name: /Play preview/ }).click();
  await expect(result.locator("img")).toHaveAttribute("src", /\/previews\/okami-rl-yamauchi\.webp$/);
  await result.getByRole("link", { name: /^Demo/ }).click();
  await expect(page.locator("#project-demo")).toHaveText("Recorded fights");
  const preview = page.getByRole("article", { name: "Leader Yamauchi gameplay preview" });
  const toggle = preview.getByRole("button", { name: /preview: Leader Yamauchi/ });
  await expect(preview.locator("img")).toHaveAttribute("src", /\/covers\/okami-rl-yamauchi\.webp$/);
  await toggle.click();
  await expect(preview.locator("img")).toHaveAttribute("src", /\/previews\/okami-rl-yamauchi\.webp$/);
  await toggle.click();
  await expect(preview.locator("img")).toHaveAttribute("src", /\/covers\/okami-rl-yamauchi\.webp$/);
});

test("the complete collection remains available without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(projectPath(baseURL));
  await expect(page.locator(".portfolio-featured-card")).toHaveCount(6);
  await expect(page.locator("[data-project-card]:visible")).toHaveCount(libraryCount);
  await expect(page.locator("[data-project-controls]")).toBeHidden();
  await context.close();
});

test("video previews respect reduced motion and support explicit playback", async ({ page, baseURL }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(projectPath(baseURL));
  const cards = page.locator(".portfolio-featured-card");
  const first = cards.first();
  const video = first.locator("video");
  const button = first.locator("[data-video-toggle]");
  const cue = first.locator("[data-preview-cue]");
  await expect(cue).toBeVisible();
  await expect(cue).toHaveCSS("opacity", "1");
  await expect(video).not.toHaveAttribute("src");
  await first.locator("[data-video-hover]").hover();
  await expect(video).toHaveJSProperty("paused", true);
  await expect(video).not.toHaveAttribute("src");
  await button.click();
  await expect(button).toHaveAttribute("aria-pressed", "true");
  await expect(video).toHaveJSProperty("paused", false);
  await expect(cue).toHaveCSS("opacity", "0");
  await expect(video).toHaveJSProperty("muted", true);
  await expect(video).toHaveJSProperty("loop", true);
  await button.click();
  await expect(video).toHaveJSProperty("paused", true);
  await expect(video).toBeHidden();
  await expect(cue).toHaveCSS("opacity", "1");
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(button).toHaveAttribute("aria-pressed", "true");
  const next = cards.nth(1);
  await next.locator("[data-video-toggle]").click();
  await expect(next.locator("video")).toHaveJSProperty("paused", false);
  await expect(video).toHaveJSProperty("paused", true);
  await expect(button).toHaveAttribute("aria-pressed", "false");
});

test("mouse hover plays a preview and leaving restores the still", async ({ page, baseURL, isMobile }) => {
  test.skip(isMobile, "Touch devices use the explicit playback button.");
  await page.goto(projectPath(baseURL));
  const card = page.locator(".portfolio-featured-card").first();
  await card.locator("[data-video-hover]").hover();
  await expect(card.locator("video")).toHaveJSProperty("paused", false);
  await expect(card.locator("video")).toBeVisible();
  await page.mouse.move(0, 0);
  await expect(card.locator("video")).toHaveJSProperty("paused", true);
  await expect(card.locator("video")).toBeHidden();
});

test("navigation and contact links contain only ready sections", async ({ page, baseURL }) => {
  await page.goto(projectPath(baseURL));
  const nav = page.locator("#navbar a.nav-link");
  await expect(nav).toHaveText(["Home", "Projects (current)", "Writing", "Photography", "About", "Publications"]);
  await expect(page.locator('footer a[href="mailto:shakthibala2004@gmail.com"]')).toHaveCount(1);
  await expect(page.locator('footer a[href="https://www.linkedin.com/in/shakthi-bala/"]')).toHaveCount(1);
});

test("navbar opens Projects, Writing, and Publications", async ({ page, baseURL }) => {
  await page.route("**/*", (route) => {
    const local = new URL(route.request().url()).origin === new URL(baseURL).origin;
    return local ? route.continue() : route.abort();
  });
  await page.goto(baseURL, { waitUntil: "domcontentloaded" });
  const toggle = page.locator(".navbar-toggler");
  if (await toggle.isVisible()) await toggle.click();
  await page
    .locator("#navbar a.nav-link")
    .filter({ hasText: /^Projects\s*$/ })
    .click();
  await expect(page).toHaveURL(/\/work\/$/);
  await page.waitForLoadState("load");
  if (await toggle.isVisible()) await toggle.click();
  await page
    .locator("#navbar a.nav-link")
    .filter({ hasText: /^Writing\s*$/ })
    .click();
  await expect(page).toHaveURL(/\/writing\/$/);
  const nav = page.locator("#navbar a.nav-link");
  await expect(nav).toHaveText(["Home", "Projects", "Writing (current)", "Photography", "About", "Publications"]);
  await page.waitForLoadState("load");
  if (await toggle.isVisible()) await toggle.click();
  await nav.filter({ hasText: /^Publications\s*$/ }).click();
  await expect(page).toHaveURL(/\/publications\/$/);
  await expect(page.getByRole("heading", { name: "Publications", level: 1 })).toBeVisible();
  await expect(nav.filter({ hasText: "Publications" })).toHaveText("Publications (current)");
  const citation = page.locator("article p").filter({ hasText: "IRIS:" });
  await expect(citation).toHaveText(
    "S. B. Shakthibala*, D. Singh*, N. J. Sanket. IRIS: Tightly Coupled Optical-Neural Design for Monocular Depth Estimation (under review in RSS)"
  );
  await expect(page.getByText("*Equal contribution.", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: /IRIS/ })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Reports", exact: true })).toBeVisible();
});

test("brand palette remains readable and fits the viewport", async ({ page, baseURL }) => {
  for (const route of ["/", "/work/", "/writing/", "/photography/", "/about/"]) {
    await page.goto(`${baseURL.replace(/\/$/, "")}${route}`, { waitUntil: "domcontentloaded" });
    await expect(page.locator("body")).toHaveCSS("background-color", "rgb(9, 9, 14)");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
    const ratio = await page.evaluate(() => {
      const luminance = (color) => {
        const values = color
          .match(/\d+/g)
          .slice(0, 3)
          .map(Number)
          .map((value) => {
            const channel = value / 255;
            return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
          });
        return values[0] * 0.2126 + values[1] * 0.7152 + values[2] * 0.0722;
      };
      const body = getComputedStyle(document.body);
      const muted = getComputedStyle(document.querySelector(".post-description") || document.body);
      return (luminance(muted.color) + 0.05) / (luminance(body.backgroundColor) + 0.05);
    });
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  }
});

test("theme switch works and remembers the visitor choice", async ({ page, baseURL }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto(projectPath(baseURL));
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(9, 9, 14)");
  const menu = page.locator(".navbar-toggler");
  if (await menu.isVisible()) await menu.click();
  const toggle = page.getByRole("button", { name: "Change color theme" });
  await expect(toggle).toBeVisible();
  // The upstream switch cycles dark -> system -> light -> dark.
  await toggle.click();
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme-setting", "light");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(247, 245, 251)");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  if (await menu.isVisible()) await menu.click();
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(9, 9, 14)");
  const stylesheet = await page.locator('link[href*="/assets/css/main.css"]').getAttribute("href");
  expect(stylesheet).not.toContain("3116ba77db9ee1581d05bb3e86fbf7f1");
});

test("home presents the six real projects with locally hosted type and still previews", async ({ page, baseURL }) => {
  await page.goto(baseURL, { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Shakthibala\s*Sivagami\s*Balamurugan\./);
  const projects = page.locator(".home-work-item");
  await expect(projects).toHaveCount(6);
  const paths = await projects
    .locator("h3 a")
    .evaluateAll((links) => links.map((link) => link.getAttribute("href").split("/").filter(Boolean).pop()));
  expect(paths).toEqual(selected);
  const images = await projects.locator("img").evaluateAll((items) => items.map((item) => item.getAttribute("src")));
  expect(images.every((path) => path.includes("/assets/projects/covers/"))).toBe(true);
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.fonts.check('16px "DM Sans"') && document.fonts.check('italic 16px "Instrument Serif"'))).toBe(true);
  const flight = page.locator(".home-hero video");
  await expect(flight).toHaveAttribute("poster", /\/flapper-flight\.webp$/);
  await expect(flight).toHaveAttribute("controls", "");
  await expect(flight).toHaveJSProperty("paused", true);
  await expect(flight).toBeInViewport({ ratio: 0.2 });
  await expect(page.locator(".home-thesis video")).toHaveAttribute("poster", /\/thesis-preview\.webp$/);
  expect(
    await projects
      .last()
      .evaluate((project) => Boolean(project.compareDocumentPosition(document.querySelector(".home-thesis")) & Node.DOCUMENT_POSITION_FOLLOWING))
  ).toBe(true);
});

test("photography preserves framing and supports keyboard viewing", async ({ page, baseURL }) => {
  await page.goto(`${baseURL.replace(/\/$/, "")}/photography/`);
  const prints = page.locator(".photo-print");
  await expect(prints).toHaveCount(7);
  for (const image of await prints.locator("img").all()) {
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((element) => element.decode());
    expect(await image.evaluate((element) => element.naturalWidth)).toBeGreaterThan(0);
  }
  const first = prints.first().locator("a");
  await first.click();
  const viewer = page.getByRole("dialog", { name: "Photograph viewer" });
  await expect(viewer).toBeVisible();
  await expect(viewer.locator("[data-photo-position]")).toHaveText("1 / 7");
  await expect(viewer.locator("[data-photo-image]")).toHaveAttribute("alt", /vaulted church ceiling/);
  await page.keyboard.press("ArrowRight");
  await expect(viewer.locator("[data-photo-position]")).toHaveText("2 / 7");
  await expect(viewer.locator("[data-photo-caption]")).toHaveText("Lights after dark");
  await page.keyboard.press("ArrowLeft");
  await expect(viewer.locator("[data-photo-position]")).toHaveText("1 / 7");
  await page.keyboard.press("Escape");
  await expect(viewer).not.toBeVisible();
  await expect(first).toBeFocused();
  const sizes = await prints.locator("img").evaluateAll((images) =>
    images.map((image) => {
      const bounds = image.getBoundingClientRect();
      return {
        displayed: bounds.width / bounds.height,
        original: Number(image.getAttribute("width")) / Number(image.getAttribute("height")),
        alt: image.alt,
      };
    })
  );
  expect(sizes.every((image) => image.alt.length > 20 && Math.abs(image.displayed / image.original - 1) < 0.01)).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
});

test("photographs remain accessible without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(`${baseURL.replace(/\/$/, "")}/photography/`);
  const photos = page.locator(".photo-print a");
  await expect(photos).toHaveCount(7);
  const response = await page.request.get(await photos.first().getAttribute("href"));
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toContain("image/jpeg");
  await context.close();
});

test("home leads with the work and links to evidence-backed research questions", async ({ page, baseURL }) => {
  await page.goto(baseURL, { waitUntil: "domcontentloaded" });
  await expect(page.locator(".home-identity")).not.toContainText(/seeking|internships|full-time/i);
  const questions = page.locator(".home-question");
  await expect(questions).toHaveCount(3);
  for (const link of await questions.locator("a").all()) {
    const response = await page.request.get(await link.getAttribute("href"));
    expect(response.ok()).toBe(true);
  }
  await page.getByRole("link", { name: "Research questions", exact: true }).click();
  await expect(page).toHaveURL(/#home-research$/);
  await expect(page.getByRole("heading", { name: "Questions behind the work", exact: true })).toBeVisible();
  const top = await page.locator("#home-research").evaluate((element) => element.getBoundingClientRect().top);
  const navBottom = await page.locator("#navbar").evaluate((element) => element.getBoundingClientRect().bottom);
  expect(top).toBeGreaterThanOrEqual(navBottom);
});

test("new project recordings use accessible native controls and downloadable evidence", async ({ page, baseURL }) => {
  for (const slug of ["gap-navigation", "devresearchflow"]) {
    await page.goto(`${baseURL.replace(/\/$/, "")}/projects/${slug}/`, { waitUntil: "domcontentloaded" });
    const video = page.locator("video");
    await expect(video).toHaveCount(1);
    await expect(video).toHaveAttribute("controls", "");
    await expect(video).toHaveAttribute("preload", "metadata");
    expect(await video.getAttribute("autoplay")).toBeNull();
    expect(await video.getAttribute("aria-label")).toBeTruthy();
    const response = await page.request.get(await video.locator("source").getAttribute("src"));
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toContain("video/mp4");
  }
  const transcript = page.getByRole("link", { name: "Read the recording transcript" });
  const response = await page.request.get(await transcript.getAttribute("href"));
  expect(await response.text()).toContain("12 records; 0 errors");
});

test("featured Rovesciata plays on demand and links to the full replay", async ({ page, baseURL }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of ["/", "/work/"]) {
    await page.goto(`${baseURL.replace(/\/$/, "")}${route}`, { waitUntil: "domcontentloaded" });
    const card = page.locator(route === "/" ? ".home-work-item" : ".portfolio-featured-card").filter({ hasText: "Rovesciata" });
    const video = card.locator("video");
    const button = card.getByRole("button", { name: /Play preview/ });
    expect(await video.getAttribute("src")).toBeNull();
    await expect(card.getByRole("link", { name: /^Demo/ })).toHaveAttribute("href", /\/projects\/rovesciata\/#project-demo$/);
    await button.click();
    await expect(video).toHaveAttribute("src", /\/video\/previews\/rovesciata\.mp4$/);
    await expect(video).toHaveJSProperty("paused", false);
    await card.getByRole("button", { name: /Pause preview/ }).click();
    await expect(video).toBeHidden();
  }
});

test("navbar quad rolls once on interaction and respects reduced motion", async ({ page, baseURL, isMobile }) => {
  for (const route of ["/", "/work/"]) {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(`${baseURL.replace(/\/$/, "")}${route}`, { waitUntil: "domcontentloaded" });
    await page.evaluate(() => document.fonts.ready);
    const brand = page.locator("#navbar .navbar-brand");
    const quad = brand.locator(".brand-quad svg");
    await expect(quad).toHaveCount(1);
    await expect(brand.locator(".brand-quad")).toHaveAttribute("aria-hidden", "true");
    await expect(brand).toHaveAttribute("href", "/");
    await expect(quad).toHaveCSS("animation-name", "none");
    const before = await brand.boundingBox();
    if (!isMobile) {
      await brand.hover();
      await expect(quad).toHaveCSS("animation-name", "navbar-quad-roll");
      await expect(quad).toHaveCSS("animation-iteration-count", "1");
      await quad.evaluate((element) => Promise.all(element.getAnimations().map((animation) => animation.finished)));
      expect(await quad.evaluate((element) => element.getAnimations().some((animation) => animation.playState === "running"))).toBe(false);
      expect((await brand.boundingBox()).width).toBe(before.width);
      await page.mouse.move(0, 0);
    }
    await page.keyboard.press("Tab");
    await brand.focus();
    await expect(brand).toBeFocused();
    await expect(quad).toHaveCSS("animation-name", "navbar-quad-roll");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(quad).toHaveCSS("animation-name", "none");
    expect(await quad.evaluate((element) => element.getAnimations().length)).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
  }
});

test("navbar quad dodges the mouse in free space and resets for keyboard or reduced motion", async ({ page, baseURL, isMobile }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(baseURL, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  const brand = page.locator("#navbar .navbar-brand");
  const quad = brand.locator(".brand-quad");
  const home = await quad.boundingBox();
  await page.mouse.move(home.x + home.width / 2, home.y + home.height / 2);
  if (isMobile) {
    await expect(quad).toHaveCSS("transform", "none");
    return;
  }
  await expect.poll(async () => (await quad.boundingBox()).x - home.x).toBeGreaterThan(25);
  const propellers = quad.locator(".brand-quad-propeller");
  await expect(propellers).toHaveCount(4);
  await expect(propellers.first()).toHaveCSS("animation-name", "navbar-propeller-spin");
  await expect(propellers.first()).toHaveCSS("animation-iteration-count", "infinite");
  await quad.evaluate((element) => Promise.all(element.getAnimations().map((animation) => animation.finished)));
  const escaped = await quad.boundingBox();
  const navbar = await page.locator("#navbar").boundingBox();
  const links = await page.locator("#navbar .navbar-nav .nav-link").evaluateAll((elements) =>
    elements
      .map((element) => element.getBoundingClientRect())
      .filter((rect) => rect.width && rect.height)
      .map((rect) => rect.left)
  );
  expect(escaped.x).toBeGreaterThanOrEqual(home.x - 1);
  expect(escaped.x + escaped.width).toBeLessThan(Math.min(...links));
  expect(escaped.y).toBeGreaterThan(navbar.y);
  expect(escaped.y + escaped.height).toBeLessThan(navbar.y + navbar.height);
  await page.mouse.move(0, 200);
  await expect.poll(async () => Math.abs((await quad.boundingBox()).x - home.x)).toBeLessThan(1);
  await page.mouse.move(home.x + home.width / 2, home.y + home.height / 2);
  await expect.poll(async () => (await quad.boundingBox()).x - home.x).toBeGreaterThan(25);
  await brand.focus();
  await expect(quad).toHaveCSS("transform", "none");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(propellers.first()).toHaveCSS("animation-name", "none");
  await page.mouse.move(0, 200);
  await page.mouse.move(home.x + home.width / 2, home.y + home.height / 2);
  await expect(quad).toHaveCSS("transform", "none");
  await page.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/\/work\/$/);
});
