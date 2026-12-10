import test from "node:test";
import assert from "node:assert/strict";
import {
  PROFILE_INFO,
  RESUME_FILE,
  PROJECTS,
  EXPERIENCES,
  EDUCATION,
  ACHIEVEMENTS,
  CERTIFICATIONS,
  TECH_CATEGORIES,
  FEATURED_TECH_TAGS,
  filterProjects,
  shouldLazyRenderCard,
  calculateScrollProgress,
  getRecruiterSocialLinks,
  computeCarouselWheelScroll,
  calculateCarouselScrollState,
  HERO_TERMINAL_STACK_SEQUENCES,
  getTerminalTypingFrame,
  AVATAR_THEME_PALETTE,
  classifyBomberTriangleGroup,
  getResponsiveAvatarCameraConfig,
  LOW_POLY_DESK_CONFIG,
  computeLowPolyDeskPlacement,
  LIVE_BACKGROUND_NODES,
  LIVE_BACKGROUND_EDGES,
  LIVE_BACKGROUND_PARTICLES,
  computeBackgroundParallax,
  SCENE_BLOOM_CONFIG,
  computeSceneBloomParams,
  SCENE_3D_NETWORK_NODES,
  SCENE_3D_NETWORK_EDGES,
  validateContactForm,
  getTopAiMlProjects,
  getTimelineMilestones,
  MARQUEE_SKILLS,
  filterMarqueeSkills,
  getMarqueeSkillsTrack,
  getResumeNewTabProps,
  getFooterContactData,
  getClickSoundParams,
  togglePortfolioLanguage,
  getPortfolioTranslations,
  MAIN_SCROLL_SECTION_IDS,
  shouldRevealSection,
  resolveProjectBySlug,
  parseProjectSlugFromUrl,
  getProjectSeoMetadata,
  DEFAULT_PORTFOLIO_SEO,
} from "./portfolioData";

test("togglePortfolioLanguage and getPortfolioTranslations toggle cleanly between English (en) and Hindi (hi)", () => {
  assert.equal(togglePortfolioLanguage("en"), "hi");
  assert.equal(togglePortfolioLanguage("hi"), "en");

  const en = getPortfolioTranslations("en");
  const hi = getPortfolioTranslations("hi");

  assert.equal(en.langCode, "en");
  assert.equal(hi.langCode, "hi");
  assert.equal(en.hero.greeting, "Hello, I'm");
  assert.equal(hi.hero.greeting, "नमस्ते, मैं हूँ");
  assert.equal(en.about.title, "About Me");
  assert.equal(hi.about.title, "मेरे बारे में");
  assert.equal(en.nav.downloadResume, "Download Resume");
  assert.equal(hi.nav.downloadResume, "रिज़्यूमे डाउनलोड");
});

test("MAIN_SCROLL_SECTION_IDS and shouldRevealSection trigger fade-in animation as sections enter the viewport", () => {
  assert.equal(MAIN_SCROLL_SECTION_IDS.length, 10);
  assert.ok(MAIN_SCROLL_SECTION_IDS.includes("landingDiv"));
  assert.ok(MAIN_SCROLL_SECTION_IDS.includes("about"));
  assert.ok(MAIN_SCROLL_SECTION_IDS.includes("skills-marquee"));
  assert.ok(MAIN_SCROLL_SECTION_IDS.includes("contact"));

  // Intersecting entry reveals immediately
  assert.equal(shouldRevealSection(true, 950, 900, false), true);
  // Bounding top inside 92% of viewport height reveals
  assert.equal(shouldRevealSection(false, 780, 900, false), true);
  // Offscreen below fold stays hidden until scrolled into view
  assert.equal(shouldRevealSection(false, 1200, 900, false), false);
  // Reduced motion always reveals immediately
  assert.equal(shouldRevealSection(false, 2500, 900, true), true);
});

test("getTerminalTypingFrame cycles through coding languages and tech stacks with typing, pause, and deleting phases", () => {
  assert.ok(HERO_TERMINAL_STACK_SEQUENCES.length >= 4);
  const firstSeq = HERO_TERMINAL_STACK_SEQUENCES[0];

  // Start of typing first sequence
  const f0 = getTerminalTypingFrame(0);
  assert.equal(f0.sequenceIndex, 0);
  assert.equal(f0.phase, "typing");
  assert.equal(f0.displayedText, firstSeq.stackText.slice(0, 1));

  // Mid-typing first sequence (after 10 chars * 42ms)
  const fMid = getTerminalTypingFrame(10 * 42);
  assert.equal(fMid.sequenceIndex, 0);
  assert.equal(fMid.phase, "typing");
  assert.equal(fMid.displayedText, firstSeq.stackText.slice(0, 11));

  // Hold pause phase when full stack string is visible
  const fullTypeTime = firstSeq.stackText.length * 42 + 200;
  const fHold = getTerminalTypingFrame(fullTypeTime);
  assert.equal(fHold.sequenceIndex, 0);
  assert.equal(fHold.phase, "pausing");
  assert.equal(fHold.displayedText, firstSeq.stackText);

  // Deleting phase
  const deleteTime = firstSeq.stackText.length * 42 + 1850 + 100;
  const fDel = getTerminalTypingFrame(deleteTime);
  assert.equal(fDel.sequenceIndex, 0);
  assert.equal(fDel.phase, "deleting");
  assert.ok(fDel.displayedText.length < firstSeq.stackText.length);
});

test("AVATAR_THEME_PALETTE and classifyBomberTriangleGroup separate inner charcoal shirt, midnight navy bomber jacket, matte black rib trim, and violet stitching", () => {
  assert.equal(AVATAR_THEME_PALETTE.innerShirtCharcoal, "#151722");
  assert.equal(AVATAR_THEME_PALETTE.bomberJacketNavy, "#101A2D");
  assert.equal(AVATAR_THEME_PALETTE.primaryViolet, "#A855F7");
  assert.equal(AVATAR_THEME_PALETTE.softLavender, "#C4A1FF");
  assert.equal(AVATAR_THEME_PALETTE.cyanAccent, "#35D6E7");

  // Center front chest -> inner charcoal crew-neck shirt opening
  assert.equal(classifyBomberTriangleGroup(0.0, 9.8, 0.35), "inner_open_front");
  // Front zipper placket edge -> restrained violet stitch trim
  assert.equal(classifyBomberTriangleGroup(0.44, 9.8, 0.35), "violet_stitch");
  // Stand-up bomber collar & wrist cuffs -> matte black rib trim
  assert.equal(classifyBomberTriangleGroup(0.65, 11.55, -0.2), "matte_black_rib");
  assert.equal(classifyBomberTriangleGroup(5.4, 9.5, 0.0), "matte_black_rib");
  // Outer chest / shoulder / sleeve -> midnight navy bomber shell
  assert.equal(classifyBomberTriangleGroup(1.05, 9.8, 0.28), "midnight_navy_shell");
});

test("Profile info contains authentic Daksh Mehra details and resume download config", () => {
  assert.equal(PROFILE_INFO.name, "Daksh Mehra");
  assert.equal(PROFILE_INFO.email, "dakshmehra817@gmail.com");
  assert.equal(PROFILE_INFO.phone, "+91-9268903379");
  assert.equal(PROFILE_INFO.degree, "B.Tech in Artificial Intelligence & Data Science");
  assert.equal(PROFILE_INFO.cgpa, "8.54 / 10");
  assert.equal(PROFILE_INFO.socials.github, "https://github.com/daksh-mehra-12");
  assert.equal(PROFILE_INFO.socials.linkedin, "https://www.linkedin.com/in/daksh-mehra/");
  assert.equal(PROFILE_INFO.socials.leetcode, "https://leetcode.com/u/CkddHtBNWB/");
  assert.equal(
    RESUME_FILE.url,
    "/assets/aistudio/Daksh_Mehra_Resume_Clickable_4f2cc6ae.pdf"
  );
  assert.equal(RESUME_FILE.filename, "Daksh_Mehra_Resume.pdf");

  const socials = getRecruiterSocialLinks();
  assert.equal(socials.length, 3);
  assert.equal(socials[0].id, "linkedin");
  assert.equal(socials[1].id, "github");
  assert.equal(socials[2].id, "leetcode");
  assert.equal(socials[2].url, "https://leetcode.com/u/CkddHtBNWB/");
});

test("calculateScrollProgress computes bounded 0-100 scroll depth percentage", () => {
  assert.equal(calculateScrollProgress(0, 5000, 1000), 0);
  assert.equal(calculateScrollProgress(2000, 5000, 1000), 50);
  assert.equal(calculateScrollProgress(4000, 5000, 1000), 100);
  assert.equal(calculateScrollProgress(5500, 5000, 1000), 100);
  assert.equal(calculateScrollProgress(-50, 5000, 1000), 0);
  assert.equal(calculateScrollProgress(100, 1000, 1000), 0);
});

test("computeCarouselWheelScroll translates vertical and horizontal wheel deltas to left/right carousel movement until boundary", () => {
  // Scrolling right from the very start (scrollLeft = 0) with vertical wheel down (deltaY > 0)
  const fromStartRight = computeCarouselWheelScroll(0, 1200, 0, 120);
  assert.equal(fromStartRight.shouldIntercept, true);
  assert.equal(fromStartRight.nextScrollLeft, 150);

  const rightScroll = computeCarouselWheelScroll(100, 1200, 0, 100);
  assert.equal(rightScroll.shouldIntercept, true);
  assert.equal(rightScroll.nextScrollLeft, 225);

  const atRightEdge = computeCarouselWheelScroll(1200, 1200, 0, 100);
  assert.equal(atRightEdge.shouldIntercept, false);

  // Scrolling left from right edge (scrollLeft = 1200) with vertical wheel up (deltaY < 0)
  const fromRightEdgeLeft = computeCarouselWheelScroll(1200, 1200, 0, -120);
  assert.equal(fromRightEdgeLeft.shouldIntercept, true);
  assert.equal(fromRightEdgeLeft.nextScrollLeft, 1050);

  const atLeftEdge = computeCarouselWheelScroll(0, 1200, 0, -100);
  assert.equal(atLeftEdge.shouldIntercept, false);

  const leftScroll = computeCarouselWheelScroll(400, 1200, 0, -100);
  assert.equal(leftScroll.shouldIntercept, true);
  assert.equal(leftScroll.nextScrollLeft, 275);

  // Supports horizontal trackpad/tilt wheel deltaX and line deltaMode (deltaMode = 1)
  const horizontalWheel = computeCarouselWheelScroll(200, 1200, 80, 10);
  assert.equal(horizontalWheel.shouldIntercept, true);
  assert.equal(horizontalWheel.nextScrollLeft, 300);

  const lineModeWheel = computeCarouselWheelScroll(0, 1200, 0, 3, 1);
  assert.equal(lineModeWheel.shouldIntercept, true);
  assert.equal(lineModeWheel.nextScrollLeft, 135);
});

test("calculateCarouselScrollState maps scrollLeft across 0..maxScrollLeft to 20%..100% and 0..totalSlides-1", () => {
  const start = calculateCarouselScrollState(0, 1000, 5);
  assert.equal(start.progressPercent, 20);
  assert.equal(start.activeIndex, 0);

  const middle = calculateCarouselScrollState(500, 1000, 5);
  assert.equal(middle.progressPercent, 60);
  assert.equal(middle.activeIndex, 2);

  const end = calculateCarouselScrollState(1000, 1000, 5);
  assert.equal(end.progressPercent, 100);
  assert.equal(end.activeIndex, 4);
});

test("shouldLazyRenderCard gates project card visuals until observed by IntersectionObserver", () => {
  const observed: Record<string, boolean> = { "aarogya-x": true };
  assert.equal(shouldLazyRenderCard("aarogya-x", observed, true), true);
  assert.equal(shouldLazyRenderCard("hirelogix", observed, true), false);
  assert.equal(shouldLazyRenderCard("hirelogix", observed, false), true);
});

test("Projects contains 4 primary projects (including BHUMI AI and 3 deployed platforms) and 2 secondary projects", () => {
  assert.equal(PROJECTS.length, 6);
  const primary = PROJECTS.filter((p) => p.type === "primary");
  assert.equal(primary.length, 4);

  const featured = PROJECTS.filter((p) => p.featured);
  assert.deepEqual(
    featured.map((p) => p.id),
    ["hirelogix", "aarogya-x", "lablens-ai", "bhumi-ai"]
  );

  const hirelogix = PROJECTS.find((p) => p.id === "hirelogix");
  assert.ok(hirelogix, "HireLogix must be present");
  assert.equal(hirelogix.liveUrl, "https://hirelogix-wd54.onrender.com");
  assert.equal(hirelogix.githubUrl, "https://github.com/daksh-mehra-12/Hirelogix-");
  assert.equal(
    hirelogix.productionBranchUrl,
    "https://github.com/daksh-mehra-12/Hirelogix-/tree/production-deploy"
  );
  assert.ok(hirelogix.technologies.includes("React"));
  assert.ok(hirelogix.technologies.includes("Gemini AI"));
  assert.ok(hirelogix.technologies.includes("Docker"));
  assert.ok((hirelogix.screenshots?.length ?? 0) >= 2);
  assert.match(hirelogix.coldStartNote || "", /Render/i);
  assert.ok(hirelogix.testingMilestones?.some((m) => m.includes("90 automated tests")));

  const aarogya = PROJECTS.find((p) => p.id === "aarogya-x");
  assert.ok(aarogya, "AarogyaX must be present");
  assert.equal(aarogya.liveUrl, "https://aarogyax.onrender.com");
  assert.equal(aarogya.githubUrl, "https://github.com/daksh-mehra-12/AarogyaX");
  assert.equal(aarogya.healthCheckUrl, "https://aarogyax.onrender.com/api/health");
  assert.match(aarogya.disclaimer || "", /not a clinically certified diagnostic system/i);
  assert.ok(aarogya.technologies.includes("Python"));
  assert.ok(aarogya.technologies.includes("FastAPI"));
  assert.ok(aarogya.technologies.includes("Scikit-learn"));
  assert.ok((aarogya.screenshots?.length ?? 0) >= 2);
  assert.ok(aarogya.testingMilestones?.some((m) => m.includes("66 automated tests")));

  const lablens = PROJECTS.find((p) => p.id === "lablens-ai");
  assert.ok(lablens, "LabLens AI must be present");
  assert.equal(lablens.liveUrl, "https://lab-lens-ai.vercel.app/");
  assert.equal(lablens.githubUrl, "https://github.com/daksh-mehra-12/LabLens-AI");
  assert.equal(
    lablens.corePrinciple,
    "AI explains. Deterministic rules classify. Doctors diagnose."
  );
  assert.match(lablens.disclaimer || "", /not a diagnostic/i);
  assert.ok(lablens.technologies.includes("FastAPI"));
  assert.ok(lablens.technologies.includes("Gemini AI"));
  assert.ok(lablens.technologies.includes("Firebase"));
  assert.ok((lablens.workflowSteps?.length ?? 0) >= 5);
  assert.ok((lablens.architectureLayers?.length ?? 0) >= 4);
  assert.ok((lablens.screenshots?.length ?? 0) >= 2);
  assert.ok(lablens.testingMilestones?.some((m) => m.includes("85 total automated tests")));

  const bhumi = PROJECTS.find((p) => p.id === "bhumi-ai");
  assert.ok(bhumi, "BHUMI AI must be present");
  assert.equal(bhumi.slug, "bhumi-ai");
  assert.equal(bhumi.title, "BHUMI AI");
  assert.equal(bhumi.subtitle, "Intelligent Personal AI Companion & Desktop Assistant");
  assert.equal(bhumi.tagline, "Beyond Conversations, Towards Intelligent Companionship.");
  assert.equal(bhumi.category, "Artificial Intelligence | Agentic AI | Desktop Automation");
  assert.equal(bhumi.status, "Active Development");
  assert.equal(bhumi.githubUrl, "https://github.com/daksh-mehra-12/BHUMI-AI");
  assert.equal(bhumi.documentationUrl, "https://github.com/daksh-mehra-12/BHUMI-AI#readme");
  assert.equal(bhumi.liveUrl, undefined);
  assert.equal(bhumi.features.length, 18);
  assert.equal(bhumi.technicalHighlights?.length, 12);
  assert.equal(bhumi.primaryTechnologies?.length, 9);
  assert.equal(bhumi.technologies.length, 25);
  assert.equal(bhumi.architectureLayers?.length, 7);
  assert.deepEqual(
    bhumi.architectureLayers?.map((l) => l.label),
    [
      "User Voice/Text Input",
      "Speech Recognition",
      "FastAPI Backend",
      "Intelligent Command Router",
      "Gemini / Ollama / Desktop Tools",
      "SQLite Memory and Productivity Engine",
      "Voice Response and Avatar Animation",
    ]
  );
  assert.equal(bhumi.plannedFeatures?.length, 4);
  assert.equal(PROJECTS.find((p) => p.id === "nova-ai"), undefined);
});

test("resolveProjectBySlug, parseProjectSlugFromUrl, and getProjectSeoMetadata support bhumi-ai and backward-compatible nova-ai routes", () => {
  const canonical = resolveProjectBySlug("bhumi-ai");
  assert.equal(canonical.project?.id, "bhumi-ai");
  assert.equal(canonical.canonicalSlug, "bhumi-ai");
  assert.equal(canonical.wasRedirected, false);

  const legacy = resolveProjectBySlug("nova-ai");
  assert.equal(legacy.project?.id, "bhumi-ai");
  assert.equal(legacy.canonicalSlug, "bhumi-ai");
  assert.equal(legacy.wasRedirected, true);

  assert.equal(parseProjectSlugFromUrl("#project/bhumi-ai", "", "/"), "bhumi-ai");
  assert.equal(parseProjectSlugFromUrl("#project/nova-ai", "", "/"), "nova-ai");
  assert.equal(parseProjectSlugFromUrl("", "?project=nova-ai", "/"), "nova-ai");
  assert.equal(parseProjectSlugFromUrl("", "", "/projects/bhumi-ai"), "bhumi-ai");

  const bhumiSeo = getProjectSeoMetadata(canonical.project);
  assert.match(bhumiSeo.title, /BHUMI AI – Intelligent Personal AI Companion & Desktop Assistant/);
  assert.match(bhumiSeo.keywords, /bhumi-ai/);
  assert.match(bhumiSeo.ogDescription, /Beyond Conversations, Towards Intelligent Companionship\./);

  const defaultSeo = getProjectSeoMetadata(null);
  assert.equal(defaultSeo.title, DEFAULT_PORTFOLIO_SEO.title);
  assert.match(defaultSeo.description, /BHUMI AI/);
});

test("filterProjects filters by category and technology tags accurately", () => {
  assert.equal(filterProjects(PROJECTS, "all", "All").length, 6);
  assert.equal(filterProjects(PROJECTS, "ai-python", "All").length, 4);
  assert.equal(filterProjects(PROJECTS, "secondary", "All").length, 2);

  const scikitProjects = filterProjects(PROJECTS, "all", "Scikit-learn");
  assert.equal(scikitProjects.length, 1);
  assert.equal(scikitProjects[0].id, "aarogya-x");

  const fastApiProjects = filterProjects(PROJECTS, "all", "FastAPI");
  assert.equal(fastApiProjects.length, 3);
  assert.deepEqual(
    fastApiProjects.map((p) => p.id),
    ["aarogya-x", "lablens-ai", "bhumi-ai"]
  );

  const geminiProjects = filterProjects(PROJECTS, "all", "Gemini AI");
  assert.equal(geminiProjects.length, 4);
  assert.deepEqual(
    geminiProjects.map((p) => p.id),
    ["hirelogix", "aarogya-x", "lablens-ai", "bhumi-ai"]
  );

  const ollamaProjects = filterProjects(PROJECTS, "all", "Ollama");
  assert.equal(ollamaProjects.length, 1);
  assert.equal(ollamaProjects[0].id, "bhumi-ai");

  const wsProjects = filterProjects(PROJECTS, "all", "WebSockets");
  assert.equal(wsProjects.length, 1);
  assert.equal(wsProjects[0].id, "bhumi-ai");

  const pythonProjects = filterProjects(PROJECTS, "all", "Python");
  assert.equal(pythonProjects.length, 5);

  assert.ok(FEATURED_TECH_TAGS.includes("Python"));
  assert.ok(FEATURED_TECH_TAGS.includes("Scikit-learn"));
  assert.ok(FEATURED_TECH_TAGS.includes("FastAPI"));
  assert.ok(FEATURED_TECH_TAGS.includes("Gemini AI"));
  assert.ok(FEATURED_TECH_TAGS.includes("Ollama"));
  assert.ok(FEATURED_TECH_TAGS.includes("WebSockets"));
});

test("Experience has HireLogix / JECRC internship with verified technologies", () => {
  assert.equal(EXPERIENCES.length, 1);
  const intern = EXPERIENCES[0];
  assert.equal(intern.role, "AI Project Intern");
  assert.match(intern.company, /HireLogix/);
  assert.match(intern.period, /February 2024/);
  assert.ok(intern.technologies.includes("FastAPI"));
  assert.ok(intern.technologies.includes("SQLAlchemy"));
});

test("Education records match verified academic credentials", () => {
  assert.equal(EDUCATION.length, 3);
  assert.match(EDUCATION[0].score, /8.54/);
  assert.match(EDUCATION[1].institution, /Bharat National Public School/);
  assert.match(EDUCATION[2].institution, /Happy English School/);
});

test("Achievements and Certifications are properly separated and verified", () => {
  assert.equal(ACHIEVEMENTS.length, 3);
  assert.ok(ACHIEVEMENTS.some((a) => a.title.includes("Aayu '26") && a.title.includes("LabLens")));
  assert.ok(ACHIEVEMENTS.some((a) => a.organization.includes("Jodhpur")));
  assert.ok(ACHIEVEMENTS.some((a) => a.title.includes("Smart India Hackathon")));
  assert.ok(ACHIEVEMENTS.some((a) => a.title.includes("National Healthcare Hackathon")));

  assert.equal(CERTIFICATIONS.length, 4);
  assert.ok(CERTIFICATIONS.some((c) => c.issuer.includes("Simplilearn")));
  assert.ok(CERTIFICATIONS.some((c) => c.issuer.includes("GeeksforGeeks")));
});

test("Tech categories cover all 6 required skill groups", () => {
  const categoryNames = TECH_CATEGORIES.map((c) => c.name);
  assert.ok(categoryNames.includes("Programming"));
  assert.ok(categoryNames.includes("Backend"));
  assert.ok(categoryNames.includes("Frontend"));
  assert.ok(categoryNames.includes("AI & Data"));
  assert.ok(categoryNames.includes("Tools"));
  assert.ok(categoryNames.includes("Core Computer Science"));
});

test("No placeholder, previous owner, or outdated NOVA AI display copy exists in data", () => {
  const sanitizedProjects = PROJECTS.map(({ legacySlugs: _ignored, ...rest }) => rest);
  const rawData = JSON.stringify({
    PROFILE_INFO,
    PROJECTS: sanitizedProjects,
    EXPERIENCES,
    EDUCATION,
    ACHIEVEMENTS,
    CERTIFICATIONS,
    TECH_CATEGORIES,
    MARQUEE_SKILLS,
    en: getPortfolioTranslations("en"),
    hi: getPortfolioTranslations("hi"),
  });

  assert.ok(!rawData.includes("Moncy"), "Should not contain 'Moncy'");
  assert.ok(!rawData.includes("Yohannan"), "Should not contain 'Yohannan'");
  assert.ok(!rawData.includes("Lorem ipsum"), "Should not contain 'Lorem ipsum'");
  assert.ok(!rawData.includes("example@mail.com"), "Should not contain 'example@mail.com'");
  assert.ok(!rawData.includes("99999999"), "Should not contain dummy phone");
  assert.ok(!/nova[\s-]*ai/i.test(rawData), "Should not contain outdated NOVA AI references in visible data");
});

test("getResponsiveAvatarCameraConfig returns balanced framing across desktop, tablet, and mobile", () => {
  const desktop = getResponsiveAvatarCameraConfig(1440);
  assert.equal(desktop.fov, 14.5);
  assert.equal(desktop.positionY, 10.85);
  assert.equal(desktop.positionZ, 43.5);
  assert.equal(desktop.zoom, 1.0);

  const tablet = getResponsiveAvatarCameraConfig(768);
  assert.equal(tablet.fov, 14.5);
  assert.equal(tablet.positionY, 10.9);
  assert.equal(tablet.positionZ, 39.0);

  const mobile = getResponsiveAvatarCameraConfig(390);
  assert.equal(mobile.fov, 15.0);
  assert.equal(mobile.positionY, 10.9);
  assert.equal(mobile.positionZ, 37.5);
});

test("computeLowPolyDeskPlacement calculates sleek low-poly desk position beneath the avatar keyboard and table", () => {
  assert.equal(LOW_POLY_DESK_CONFIG.name, "LowPolyDeveloperDesk");
  assert.equal(LOW_POLY_DESK_CONFIG.colors.tabletopSlate, "#141D33");
  assert.equal(LOW_POLY_DESK_CONFIG.colors.violetAccent, "#A855F7");
  assert.equal(LOW_POLY_DESK_CONFIG.colors.cyanAccent, "#35D6E7");

  const fallback = computeLowPolyDeskPlacement(null, null);
  assert.equal(fallback.topY, 8.48);
  assert.equal(fallback.centerX, 0);
  assert.equal(fallback.centerZ, 2.18);
  assert.ok(fallback.legHeight > 4.5);

  const aligned = computeLowPolyDeskPlacement(
    { minX: -1.1, maxX: 1.1, minY: 8.52, maxY: 8.72, minZ: 1.4, maxZ: 2.4 },
    { minX: -2.8, maxX: 2.8, minY: 8.2, maxY: 8.5, minZ: 0.9, maxZ: 3.3 }
  );
  assert.equal(aligned.topY, 8.5);
  assert.equal(aligned.centerX, 0);
  assert.equal(aligned.centerZ, 2.18);
  assert.equal(aligned.legHeight, 4.92);
});

test("Live background configuration defines staggered nodes, signal edges, and sparse particles", () => {
  assert.equal(LIVE_BACKGROUND_NODES.length, 16);
  assert.ok(LIVE_BACKGROUND_NODES.some((n) => n.tone === "violet"));
  assert.ok(LIVE_BACKGROUND_NODES.some((n) => n.tone === "cyan"));

  assert.equal(LIVE_BACKGROUND_EDGES.length, 20);
  const signalEdges = LIVE_BACKGROUND_EDGES.filter((e) => e.hasSignal);
  assert.equal(signalEdges.length, 8);
  assert.ok(signalEdges.every((e) => (e.signalDurationSec ?? 0) >= 6));

  assert.equal(LIVE_BACKGROUND_PARTICLES.length, 16);
  assert.ok(LIVE_BACKGROUND_PARTICLES.every((p) => p.opacity <= 0.45 && p.driftDurationSec >= 18));
});

test("computeBackgroundParallax computes restrained cursor parallax and respects prefers-reduced-motion and touch devices", () => {
  // Center of viewport -> 0 offset
  const center = computeBackgroundParallax(720, 450, 1440, 900, false, false);
  assert.equal(center.networkX, 0);
  assert.equal(center.networkY, 0);
  assert.equal(center.particlesX, 0);
  assert.equal(center.particlesY, 0);

  // Top-left corner -> positive network/particle shift, negative glow shift within bounds
  const topLeft = computeBackgroundParallax(0, 0, 1440, 900, false, false);
  assert.equal(topLeft.networkX, 10);
  assert.equal(topLeft.networkY, 8);
  assert.equal(topLeft.particlesX, 15);
  assert.equal(topLeft.particlesY, 12);
  assert.equal(topLeft.glowX, -8);
  assert.equal(topLeft.glowY, -6);

  // Reduced motion -> all zero
  const reduced = computeBackgroundParallax(100, 100, 1440, 900, true, false);
  assert.equal(reduced.networkX, 0);
  assert.equal(reduced.particlesX, 0);
  assert.equal(reduced.glowX, 0);

  // Coarse pointer (touch device) -> all zero
  const touch = computeBackgroundParallax(100, 100, 1440, 900, false, true);
  assert.equal(touch.networkX, 0);
  assert.equal(touch.particlesX, 0);
  assert.equal(touch.glowX, 0);
});

test("computeSceneBloomParams configures subtle bloom threshold and emissive intensities for cyan and violet accents and 3D network nodes", () => {
  assert.equal(SCENE_BLOOM_CONFIG.tintCyan, "#35D6E7");
  assert.equal(SCENE_BLOOM_CONFIG.tintViolet, "#A855F7");
  assert.ok(SCENE_BLOOM_CONFIG.threshold >= 0.5 && SCENE_BLOOM_CONFIG.threshold <= 0.75);

  const desktopParams = computeSceneBloomParams(1440, false, false);
  assert.equal(desktopParams.strength, 0.22);
  assert.equal(desktopParams.radius, 0.42);
  assert.equal(desktopParams.threshold, 0.68);
  assert.equal(desktopParams.resolutionScale, 1.0);
  assert.ok(desktopParams.accentEmissiveIntensity.headphoneVioletRing > desktopParams.threshold);
  assert.ok(desktopParams.accentEmissiveIntensity.deskLedTrim > desktopParams.threshold);
  assert.ok(desktopParams.accentEmissiveIntensity.networkNodeCore > desktopParams.threshold);

  const mobileParams = computeSceneBloomParams(390, false, false);
  assert.equal(mobileParams.strength, 0.18);
  assert.equal(mobileParams.resolutionScale, 0.75);

  const softwareParams = computeSceneBloomParams(1440, true, true);
  assert.equal(softwareParams.strength, 0.14);
  assert.equal(softwareParams.resolutionScale, 0.5);

  assert.equal(SCENE_3D_NETWORK_NODES.length, 12);
  assert.ok(SCENE_3D_NETWORK_NODES.some((n) => n.tone === "cyan"));
  assert.ok(SCENE_3D_NETWORK_NODES.some((n) => n.tone === "violet"));
  assert.equal(SCENE_3D_NETWORK_EDGES.length, 13);
});

test("validateContactForm validates email and message fields accurately", () => {
  // Empty email and message
  const emptyResult = validateContactForm({ email: "", message: "" });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.email?.includes("required"));
  assert.ok(emptyResult.errors.message?.includes("empty"));

  // Invalid email format and too-short message
  const invalidResult = validateContactForm({
    email: "invalid-email",
    message: "Too short",
  });
  assert.equal(invalidResult.isValid, false);
  assert.ok(invalidResult.errors.email?.includes("valid email"));
  assert.ok(invalidResult.errors.message?.includes("10 characters"));

  // Valid email and message
  const validResult = validateContactForm({
    name: "Recruiter",
    email: "recruiter@company.com",
    subject: "AI Engineer Role",
    message: "Hi Daksh, we would like to schedule an interview with you.",
  });
  assert.equal(validResult.isValid, true);
  assert.equal(Object.keys(validResult.errors).length, 0);
});

test("getTopAiMlProjects returns top AI/ML projects with verified deployed live URLs only for deployed apps", () => {
  const topAiProjects = getTopAiMlProjects();
  assert.equal(topAiProjects.length, 4);

  const deployedIds = new Set(["hirelogix", "aarogya-x", "lablens-ai"]);
  for (const project of PROJECTS) {
    assert.ok(project.description.length > 20, `${project.title} must have a description`);
    assert.ok(project.technologies.length >= 4, `${project.title} must list its technology stack`);
    assert.ok(project.githubUrl && project.githubUrl.startsWith("https://"), `${project.title} must have a githubUrl`);
    if (deployedIds.has(project.id)) {
      assert.ok(project.liveUrl && project.liveUrl.startsWith("https://"), `${project.title} must have a liveUrl`);
    } else {
      assert.equal(project.liveUrl, undefined, `${project.title} should not have a liveUrl since it is not deployed`);
    }
  }
});

test("getTimelineMilestones combines internship experiences and educational background for the vertical timeline", () => {
  const allMilestones = getTimelineMilestones("all");
  assert.equal(allMilestones.length, 4);

  const internships = getTimelineMilestones("internship");
  assert.equal(internships.length, 1);
  assert.equal(internships[0].category, "internship");
  assert.equal(internships[0].title, "AI Project Intern");
  assert.match(internships[0].organization, /HireLogix/);
  assert.ok(internships[0].technologies?.includes("FastAPI"));

  const educationItems = getTimelineMilestones("education");
  assert.equal(educationItems.length, 3);
  assert.equal(educationItems[0].category, "education");
  assert.match(educationItems[0].title, /Artificial Intelligence & Data Science/);
  assert.match(educationItems[0].score || "", /8.54/);
});

test("MARQUEE_SKILLS, filterMarqueeSkills, and getMarqueeSkillsTrack include Python, TensorFlow, PyTorch, React, and SQL and duplicate track seamlessly", () => {
  const names = MARQUEE_SKILLS.map((s) => s.name);
  assert.equal(MARQUEE_SKILLS[0].name, "Python");
  assert.equal(MARQUEE_SKILLS[1].name, "TensorFlow");
  assert.equal(MARQUEE_SKILLS[2].name, "PyTorch");
  assert.equal(MARQUEE_SKILLS[3].name, "React");
  assert.ok(names.includes("SQL"));

  const aiMlSkills = filterMarqueeSkills(MARQUEE_SKILLS, "AI & ML");
  assert.ok(aiMlSkills.length >= 6);
  assert.ok(aiMlSkills.every((s) => s.domain === "AI & ML"));

  const backendSkills = filterMarqueeSkills(MARQUEE_SKILLS, "Backend & Data");
  assert.ok(backendSkills.length >= 4);
  assert.ok(backendSkills.every((s) => s.domain === "Backend & Data"));

  const track = getMarqueeSkillsTrack(MARQUEE_SKILLS, 2);
  assert.equal(track.length, MARQUEE_SKILLS.length * 2);
  assert.equal(track[0].name, "Python");
  assert.equal(track[MARQUEE_SKILLS.length].name, "Python");
});

test("getResumeNewTabProps configures prominent Download Resume link to open official clickable PDF in a new browser tab", () => {
  const resumeProps = getResumeNewTabProps();
  assert.equal(resumeProps.label, "Download Resume");
  assert.equal(
    resumeProps.href,
    "/assets/aistudio/Daksh_Mehra_Resume_Clickable_4f2cc6ae.pdf"
  );
  assert.equal(resumeProps.target, "_blank");
  assert.equal(resumeProps.rel, "noopener noreferrer");
});

test("getFooterContactData returns verified contact info, email address, and LinkedIn and GitHub profile URLs", () => {
  const footerData = getFooterContactData();
  assert.equal(footerData.name, "Daksh Mehra");
  assert.equal(footerData.email, "dakshmehra817@gmail.com");
  assert.equal(footerData.phone, "+91-9268903379");
  assert.equal(footerData.location, "Jaipur, Rajasthan, India");
  assert.equal(footerData.linkedinUrl, "https://www.linkedin.com/in/daksh-mehra/");
  assert.equal(footerData.githubUrl, "https://github.com/daksh-mehra-12");
  assert.equal(
    footerData.resumeUrl,
    "/assets/aistudio/Daksh_Mehra_Resume_Clickable_4f2cc6ae.pdf"
  );
});

test("getClickSoundParams computes tactile Web Audio click parameters and respects mute state", () => {
  const interactiveClick = getClickSoundParams(true, true, false);
  assert.equal(interactiveClick.shouldPlay, true);
  assert.equal(interactiveClick.variant, "interactive");
  assert.ok(interactiveClick.primaryFreqHz > interactiveClick.endFreqHz);
  assert.ok(interactiveClick.peakGain > 0 && interactiveClick.peakGain <= 0.12);

  const ambientClick = getClickSoundParams(false, true, false);
  assert.equal(ambientClick.shouldPlay, true);
  assert.equal(ambientClick.variant, "ambient");
  assert.ok(ambientClick.peakGain < interactiveClick.peakGain);

  const mutedClick = getClickSoundParams(true, false, false);
  assert.equal(mutedClick.shouldPlay, false);
  assert.equal(mutedClick.peakGain, 0);
});
