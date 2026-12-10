import siteMapOverview from '../assets/features/overview-site-map.png';
import siteMapZoneADetailed from '../assets/features/zone-a-detailed-site-map.png';
import siteMapZoneASidebar from '../assets/features/zone-a-sidebar-details.png';

export type Challenge = {
  title: string;
  description: string;
};

export type Feature = {
  id: string;
  title: string;
  project: string;
  company: string;
  tech: string[];
  problem: string;
  challenges: Challenge[];
  solution: string;
  solutionPoints: string[];
  screenshots?: string[];         // optional — add when available
  screenshotDisclaimer?: string;  // shown below screenshots when set
  impactUrl?: string;
  impactLabel?: string;
  impactKicker?: string;          // defaults to "Customer Impact"
};

export const features: Feature[] = [
  {
    id: 'site-map',
    title: 'Real-Time Site Map',
    project: 'Fleet Management Platform',
    company: 'Siemens',
    tech: ['Angular', 'MapTiler', 'GeoJSON', 'QGIS', 'TypeScript', 'WebSockets'],
    problem:
      'Fleet operators had no single view of their depot\'s charging status. Critical data was scattered across multiple systems: which chargers were in use, faulted, or available; what state of charge each vehicle was at; which vehicle was connected to which charger in which parking spot. Operators had to manually cross-reference data from different screens, making it slow and error-prone to respond to charging issues in real time.',
    challenges: [
      {
        title: 'Custom map layers, not just markers',
        description:
          'This wasn\'t a simple "drop a pin on a map" task. Charging stations, vehicles, and parking spots each needed custom GeoJSON polygon and icon layers with precise positioning.',
      },
      {
        title: 'Scaling & rotation on zoom',
        description:
          'Every entity had to scale correctly as users zoomed in/out, and parking spots weren\'t always aligned horizontally. They required arbitrary rotation angles to match the real-world depot layout.',
      },
      {
        title: 'Real-time style updates without re-rendering',
        description:
          'Charger status, vehicle state of charge, and power values update live via WebSockets. The map source had to be patched in place: a full re-render would have caused visible flicker and performance issues.',
      },
      {
        title: 'Library evaluation & GeoJSON authoring',
        description:
          'Multiple mapping SDKs were evaluated. MapTiler was chosen for pricing, Angular compatibility, and GeoJSON support. QGIS (a desktop GIS tool) was used to author the site GeoJSON because MapTiler\'s built-in editor had limitations for complex shapes.',
      },
    ],
    solution:
      'Designed a layered map architecture using the MapTiler SDK, where each visual concern is a separate, independently updateable layer. Live data patches the map source directly without re-rendering, keeping the UI smooth and real-time.',
    solutionPoints: [
      'Polygon layers for parking spots, icon layers for chargers & vehicles, point layers for text labels',
      'A simplified zoom-out layer for site overview at low zoom levels',
      'Real-time charging progress (state of charge, power values) rendered as live overlays',
      'Click any parking spot → a side panel slides in with full charger & vehicle details',
      'Animated zone transitions when zooming between different areas of the site',
    ],
    screenshots: [siteMapOverview, siteMapZoneADetailed, siteMapZoneASidebar],
    screenshotDisclaimer: 'Screenshots are recreated locally with dummy data for reference purposes only and do not represent actual production data.',
    impactUrl: 'http://linkedin.com/feed/update/urn:li:ugcPost:7363844747385364480/',
    impactLabel: 'See customer recognition on LinkedIn',
  },
  {
    id: 'micro-frontend-architecture',
    title: 'Micro Frontend Architecture with Module Federation',
    project: 'Micro Frontend Platform',
    company: 'Multi-team product',
    tech: ['Module Federation', 'Angular', 'React', 'TypeScript', 'Web Components', 'RBAC'],
    problem:
      'One product, multiple teams, and two frameworks already in play. A single monolithic frontend meant every team shipped on the same release train: one team\'s regression blocked everyone, build times grew with every feature, and a team that wanted React could not have it because the repo was Angular. The product needed independently deployable pieces that still felt like one application to the user.',
    challenges: [
      {
        title: 'Two frameworks, one running page',
        description:
          'An Angular shell had to host both Angular and React remotes in the same browser tab, each mounting into the shell\'s layout without fighting over the DOM, and without bundling two copies of a framework into one page load.',
      },
      {
        title: 'Shared dependencies without version drift',
        description:
          'Remotes are built and deployed on their own schedules, so shared libraries had to be singletons with strict version checks. Get this wrong and you ship two React instances, or an Angular remote silently running against the shell\'s older version.',
      },
      {
        title: 'One session across independently deployed apps',
        description:
          'Auth could not be solved per remote. The shell owns the session as the single source of truth and broadcasts it, so a remote never holds a token, never renders a login form, and still knows exactly who the user is and what they may do.',
      },
      {
        title: 'A contract teams could rely on',
        description:
          'Once apps are decoupled, the integration points become the risk. Event names, session shape, roles, and permissions had to live in one typed contract that every remote compiles against, rather than in three slightly different local copies.',
      },
      {
        title: 'Routing and deep links that survive the seams',
        description:
          'The shell owns the URL, but each remote has its own internal routes. Deep links and browser back had to work across remote boundaries so the composition stays invisible to the user.',
      },
    ],
    solution:
      'Designed an Angular shell that loads React and Angular remotes at runtime over Module Federation. The shell owns layout, routing, and the session; each remote owns its own feature, build, and deploy. Cross-framework communication goes through a typed event bus rather than direct imports, which keeps the apps genuinely independent.',
    solutionPoints: [
      'Angular shell as host, with React and Angular remotes loaded at runtime and mounted into shell-owned routes',
      'Each remote exposes a narrow entry point: a mount function for the React remote, a component for the Angular remote',
      'Shared libraries configured as strict-version singletons so one framework instance serves the whole page',
      'Shell as the only auth authority: it holds the access token, handles silent refresh, and broadcasts session changes',
      'Role and permission guards on the shell side, with matching guard components and directives inside each remote',
      'A typed contracts package defining event names, session shape, roles, and permissions as the single source of truth',
      'Independent deploys: a remote ships on its own cadence without rebuilding or redeploying the shell',
    ],
  },
  {
    id: 'react-revision-deck',
    title: 'React Revision Deck',
    project: 'Learning in Public',
    company: 'Personal Project',
    tech: ['React 19', 'TypeScript', 'React Router', 'Vite', 'Mermaid'],
    problem:
      'After years deep in the Angular ecosystem, I came back to React and hit a specific kind of gap: I understood the concepts, I just could not recall the details on demand. Which hook for this? Why did that effect fire twice? Existing material did not help, because tutorials are written for the first time you meet an idea, not the fifth. I wanted the opposite of a course: maximum signal, zero setup, instant recall.',
    challenges: [
      {
        title: 'Revision needs a different shape than teaching',
        description:
          'A tutorial can afford long build-up. A revision deck cannot. Every page had to answer only the two questions that matter under pressure: when do I reach for this, and when does it bite me?',
      },
      {
        title: 'Keeping it recallable, not just readable',
        description:
          'Prose is easy to write and hard to remember. Hooks, gotchas, and performance notes had to collapse into decision tables and five-second code samples that could be scanned rather than read.',
      },
      {
        title: 'Demos that show the trap, not the happy path',
        description:
          'Each concept page needed a live demo you can actively break, so the failure mode (stale closures, missing cleanup, needless re-renders) is something you watch happen instead of something you take on faith.',
      },
      {
        title: 'Linkable structure for a multi-section reference',
        description:
          'The cheatsheet spans eight sections. Tab state is synced to the URL hash so any section is deep-linkable and survives a refresh, which also makes it shareable with a teammate mid-discussion.',
      },
    ],
    solution:
      'Built and shipped a React revision site: one idea per page, each with a live demo, plus a wide cheatsheet covering hooks, traps, performance, structure, routing, auth, and API patterns. Written as I learned, which means it is organised the way my own recall actually failed.',
    solutionPoints: [
      'Cheatsheet split into eight hash-routed sections: Hooks, Tips & Traps, Performance, Structure, Routing, Auth & RBAC, API Calls, Reference',
      'All React hooks catalogued with when-to-use and when-it-hurts guidance instead of API restatement',
      'Concept pages for props, useState, useMemo, useEffect, Context, Router, conditional rendering, and async data, each with an interactive demo',
      'A code-review track covering re-renders, effect leaks, state correctness, boundaries, and lazy loading',
      'Mermaid diagrams for auth and data flows, plus an Angular-to-React bridge page for concepts that do not map one to one',
    ],
    impactUrl: 'https://react-revision-xi.vercel.app/cheatsheet#hooks',
    impactLabel: 'Browse the React cheatsheet I built while learning',
    impactKicker: 'Live Site',
  },
];
