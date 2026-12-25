---
templateKey: home
title: test
about:
  name: Aaron Jay
  title: Full Stack Developer / AI Workflow Developer
  body: ""
overview:
  body: I'm a developer with 4+ years of experience building web applications from
    front to back. I enjoy turning ideas into real, working products — writing
    clean code, solving hard problems, and shipping things that people actually
    use.
experiences:
  - hidden: false
    hideStacks: true
    date: March 2026 - Present
    company:
      name: State And Liberty Clothing Co.
      link: https://stateandliberty.com
    title: AI Automation Developer
    body: Full-stack engineer responsible for designing, building, and maintaining
      the internal technology platform that powers retail operations across 53
      stores and still counting. Sole developer bridging the gap between business
      operations and engineering — translating manual, error-prone workflows
      into automated, data-driven systems.
    contributions:
      - contribution: Developed a 76-component React library (@state-and-liberty/ui)
          built on Base UI + shadcn patterns with a navy-first design system
          tailored for data-dense admin interfaces, now adopted across 19
          internal applications. Ships via both shadcn registry and npm
          package with full CI/CD to GitHub Pages.
      - contribution: Designed and built an end-to-end RFID inventory reconciliation
          system automating cycle count processing across 53 retail stores and counting,
          reducing per-store correction time from 30+ minutes to under 10
          seconds.
      - contribution: Architected and built the operations control plane for the n8n
          RFID pipeline — a single dashboard where non-technical ops  staff
          trigger workflows, review stats and error logs, run manual recounts,
          and handshake with stores on recount decisions,  eliminating their
          dependency on the raw n8n console.
      - contribution: Built Purge App, with daily n8n workflows that flag slow-moving
          and non-moving items and build each store's purge list, and a
          phone-first scanner that pulls those sizes out of each store and sends
          them back through the distribution centre to the stores where they
          sell best. It automatically creates a FedEx return label for every
          box — replacing manual label creation and hand-entered tracking
          numbers — with a native iOS and Android client built in Expo.
      - contribution: Engineered resilient error handling across 74 workflow nodes —
          error output branching, failure notifications, idempotent corrections,
          and a reusable execution replay system for recovering failed
          mid-pipeline runs.
  - hideStacks: true
    date: Jul 2024 - March 2026
    company:
      name: BK Keyforce
    title: Front End Engineer
    body: As a Frontend Engineer at BK Keyforce, I play a key role in architecting
      and developing robust, scalable, and performant user interfaces for
      mission-critical web applications. My responsibilities span across the
      full frontend development lifecycle, from ideation and prototyping to
      implementation and optimization. I collaborate closely with
      cross-functional teams including backend engineers, designers, and product
      managers to deliver seamless and intuitive user experiences.
    contributions:
      - contribution: Contributed to 4 different projects, delivering scalable frontend
          solutions and collaborating with cross-functional teams to meet
          business requirements.
      - contribution: Actively contributed to full-stack application development,
          building both frontend interfaces and backend services to deliver
          complete end-to-end solutions.
      - contribution: Designed and integrated authentication systems, implementing
          secure flows with token refresh, session management, and role-based
          access control.
      - contribution: Applied security best practices including input sanitization,
          HTTP-only cookies, and Content Security Policy (CSP) to prevent XSS
          and CSRF attacks.
      - contribution: Implemented data-fetching strategies with caching, automatic
          refetching, and optimistic updates to reduce boilerplate by 40% and
          improve data synchronization.
      - contribution: Implemented global state management across multiple projects,
          simplifying state handling and reducing re-render overhead for
          improved performance.
      - contribution: Established frontend design patterns including component
          composition, custom hooks, and state management strategies to ensure
          scalable, maintainable, and consistent code across the team.
      - contribution: Developed unit and end-to-end tests using Vitest and Playwright,
          ensuring code reliability and catching regressions early in the
          development cycle.
      - contribution: Leveraged AI-assisted coding tools (GitHub Copilot, Claude) to
          accelerate development, streamline debugging, and improve code
          documentation, resulting in 40% faster iteration cycles and more
          maintainable codebases.
      - contribution: Utilized Model Context Protocol (MCP) to integrate AI assistants
          with development tools and external services, enabling context-aware
          assistance and streamlined workflows.
      - contribution: Integrated AI-powered design-to-code workflows to transform Figma
          mockups into production-ready components, reducing manual translation
          time by 60% while maintaining design fidelity.
      - contribution: Configured custom agent skills in Claude to enhance AI
          capabilities for domain-specific tasks, improving code generation
          accuracy and output quality.
    stacks:
      - stack name: ReactJS
      - stack name: Nextjs
      - stack name: TypeScript
      - stack name: Tailwind
      - stack name: Laravel
    hidden: false
  - hideStacks: true
    date: Sep 2022 - Jul 2024
    company:
      name: Blackfort
    title: Front End Developer
    body: I played a hands-on role in the end-to-end development of various web
      applications, collaborating across multiple teams to deliver high-quality,
      functional, and visually consistent web experiences. I contributed to the
      design, implementation, testing, and optimization of features across
      several projects, each with unique goals and requirements. Working in a
      dynamic and fast-paced environment, I frequently interacted with
      designers, backend developers, QA engineers, and product stakeholders to
      ensure technical alignment, design fidelity, and user satisfaction.
    contributions:
      - contribution: Delivered 5+ CMS projects as a frontend developer, working with
          clients across various industries and ensuring timely project
          completion.
      - contribution: Gained expertise in multiple web frameworks including ReactJS and
          .NET Blazor, adapting to different tech stacks based on project
          requirements.
      - contribution: Integrated headless CMS platforms (NetlifyCMS, Umbraco) and
          implemented i18n, SEO optimization, and Google services integration.
    stacks:
      - stack name: ReactJS
      - stack name: GatsbyJS
      - stack name: TypeScript
      - stack name: SCSS
      - stack name: .NET Blazor
    hidden: false
  - hideStacks: true
    date: Jan 2022 - Apr 2022
    title: Associate Software Engineer
    body: Designed and built workflow automation systems and internal tools that
      streamlined operations, replacing manual processes with event-driven
      pipelines integrating ERP, RFID, and third-party APIs. Developed
      full-stack dashboards and monitoring tools using Next.js, React, and
      PostgreSQL, giving operations teams real-time visibility into automated
      processes. Owned the full lifecycle from requirements gathering with
      stakeholders to production deployment, debugging live executions, and
      iterating on business logic. Built resilient, self-recovering automation
      architecture with error handling, idempotency safeguards, and reusable
      recovery workflows to maintain zero-downtime operations at scale.
    stacks:
      - stack name: Angular
      - stack name: TypeScript
      - stack name: CSS
      - stack name: Laravel
    company:
      name: Rakso CT
    hidden: false
skills:
  - category: Frontend
    items:
      - skill_name: HTML
      - skill_name: CSS
      - skill_name: JavaScript
      - skill_name: ReactJS
      - skill_name: Angular
      - skill_name: VueJS
      - skill_name: NextJS
      - skill_name: TypeScript
      - skill_name: TailwindCSS
  - category: Backend
    items:
      - skill_name: NodeJS
      - skill_name: Laravel
      - skill_name: ASP.NET Core
      - skill_name: REST API
      - skill_name: GraphQL
  - category: Testing
    items:
      - skill_name: React Testing Library
      - skill_name: Vitest
      - skill_name: Cypress
      - skill_name: Jest
      - skill_name: Playwright
      - skill_name: Storybook
  - category: Database
    items:
      - skill_name: MySQL
      - skill_name: PostgreSQL
      - skill_name: Supabase
      - skill_name: Drizzle ORM
  - category: AI Tools
    items:
      - skill_name: Claude Code
      - skill_name: n8n
      - skill_name: Claude API
      - skill_name: ChatGPT
      - skill_name: MCP Integration
      - skill_name: Prompt Engineering
  - category: Other
    items:
      - skill_name: Git
      - skill_name: GitHub
      - skill_name: GitLab
      - skill_name: Figma
      - skill_name: UI/UX
      - skill_name: Vercel
      - skill_name: CMS Integration
      - skill_name: Azure Boards
      - skill_name: Jira
projects:
  - hidden: false
    featured: true
    hideStacks: false
    image: ../../assets/landscape-placeholder-e1608289113759.png
    title: Purge App
    body: >-
      **Purge App** is an internal retail operations platform for **State &
      Liberty** that keeps stock where it sells. Sizes that are not moving in
      one store are pulled out and sent back through the distribution centre
      to be redistributed to the stores where they sell best. Every day, an **n8n** workflow
      finds the items in each store that are slow-moving or non-moving (no
      sales for a set period) and meet the purge conditions, and a
      recommendation builder, also built in **n8n**, turns them into each
      store's purge list from fresh catalog, on-hand, sales and threshold data.


      Store associates work the list in a phone-first scanner, boxing items as they scan them, while exceptions are approved and activity is monitored from the admin pages. When a purge is submitted, **n8n** workflows notify everyone involved so the boxes can be shipped and redistributed.


      I integrated **FedEx** end to end: when a store submits a purge, a FedEx return label is created for every box and delivered both as a download in the app and by email, with the tracking number saved automatically. This replaced creating labels by hand in ShipStation and typing in tracking numbers. An hourly sync pulls each box's FedEx delivery status into the admin pages, so Ops can see what is in transit, delivered or stuck without looking anything up.


      I also built the native **iOS and Android** app with **Expo**, using a Google sign-in handoff and revocable device tokens.
    stacks:
      - stack name: NextJS
      - stack name: TypeScript
      - stack name: Drizzle ORM
      - stack name: PostgreSQL
      - stack name: Tailwind
      - stack name: Expo
      - stack name: React Native
      - stack name: n8n
      - stack name: FedEx API
  - hidden: false
    featured: true
    hideStacks: false
    image: ../../assets/landscape-placeholder-e1608289113759.png
    title: RFID Cycle Count Dashboard
    body: >-
      An internal tool for **State & Liberty** that orchestrates store-level
      RFID inventory cycle counts, reconciles them against **Brightpearl**, and
      audits every step of resolving discrepancies between stores and the
      inventory team. Together with a set of **n8n** workflows, it replaces a
      manual process that took 15–30 minutes per store every week — API
      extraction, SKU lookups, spreadsheet updates, email coordination and CSV
      imports.


      Built as an installable web app with offline support and push notifications, plus a "Store View" that lets admins see exactly what a given store sees.
    stacks:
      - stack name: NextJS
      - stack name: TypeScript
      - stack name: Drizzle ORM
      - stack name: PostgreSQL
      - stack name: TanStack Query
      - stack name: Tailwind
      - stack name: n8n
  - hidden: false
    featured: true
    hideStacks: false
    image: ../../assets/landscape-placeholder-e1608289113759.png
    title: FedEx Label MCP
    body: >-
      A **Model Context Protocol** server that lets **Claude** work with State &
      Liberty's shipping-label app. It exposes eight read-only tools — commodity
      and HTS code lookups, shipping-contact validation, stuck-shipment triage,
      a full overview of any request, and schema drift checks — plus a gated
      write path that creates **FedEx** labels. Labels go to the sandbox by
      default; production labels require explicit confirmation, and every batch
      is idempotent and can be previewed with a dry run.
    stacks:
      - stack name: Node.js
      - stack name: MCP
      - stack name: PostgreSQL
      - stack name: Zod
      - stack name: n8n
      - stack name: Claude
  - hidden: false
    featured: true
    hideStacks: false
    image: ../../assets/landscape-placeholder-e1608289113759.png
    title: Wedding Invitation
    link: https://wedding-invitation-rust-alpha.vercel.app
    body: >-
      A personalised wedding invitation site where every guest gets their own
      private link, and only valid links can view the invitation and RSVP.
      Guests and RSVPs are stored in **Supabase**, and all the wording, dates,
      venues and link-preview image are edited in the browser through an
      embedded **Payload CMS** — no code changes needed. Animated with **GSAP**,
      with a development-only theme switcher for previewing colour palettes,
      fonts, headers and layouts.
    stacks:
      - stack name: NextJS
      - stack name: TypeScript
      - stack name: Supabase
      - stack name: Payload CMS
      - stack name: GSAP
      - stack name: Vercel
  - hidden: false
    featured: true
    hideStacks: false
    image: ../../assets/landscape-placeholder-e1608289113759.png
    title: Resumint
    link: https://resumint-pi.vercel.app
    body: >-
      An AI-assisted resume builder. Import an existing PDF resume and an LLM
      (via **Groq**) parses it into structured sections — header, experience,
      education, projects, skills, certificates and more — ready to edit
      section by section, reorder with drag and drop, and export back to PDF.
    stacks:
      - stack name: NextJS
      - stack name: TypeScript
      - stack name: Groq
      - stack name: React PDF
      - stack name: dnd kit
  - hidden: false
    featured: true
    hideStacks: false
    body: >-
      **Daimasu** is a high-end Japanese dining establishment in the
      Philippines. I created their website entirely through AI-assisted
      development, using **Figma MCP** and **Claude** to transform design files
      directly into production-ready code—without writing code manually. This
      approach demonstrated how AI tooling can streamline the
      design-to-development pipeline while maintaining high standards for
      performance and user experience.




      Claude accelerated development by generating well-structured boilerplate and applying modern web development best practices automatically—from performance optimizations and rendering strategies to component architecture and data fetching patterns. The AI consistently produced clean, maintainable code that required minimal manual refinement, showcasing how AI can handle the full spectrum of frontend development tasks.
    image: ../../assets/daimasu.png
    title: Daimasu
    stacks:
      - stack name: ReactJS
      - stack name: NextJS
      - stack name: TypeScript
      - stack name: Tailwind
      - stack name: Laravel
      - stack name: Claude Code
  - hidden: false
    featured: true
    hideStacks: false
    image: ../../assets/vortexwear.png
    title: Vortexwear PH
    link: https://vortexwearph.com/?_cd=d3b73627c8643abc5d5582b36ac8a870ded1db3e26cf5ac9431566366e248d26&_uid=121714311461&preview_theme_id=182196273445&preview_token=gr4eeo84ijpd7kqivh3xribajn4ags5b
    stacks:
      - stack name: Liquid
      - stack name: CSS/SCSS
      - stack name: JavaScript
      - stack name: Shopify CLI
      - stack name: Augment Code
    body: A Shopify storefront built on a customized Liquid theme, extending an
      existing base theme architecture. Development was accelerated using
      Augment Code as an AI-assisted coding tool to modify theme templates,
      sections, and snippets. Customizations include tailored Liquid template
      logic, custom CSS/SCSS styling, and JavaScript enhancements integrated
      within Shopify's theme structure. The theme leverages Shopify's section
      schema for merchant-configurable components while maintaining
      compatibility with Shopify's Online Store 2.0 framework.
  - hidden: false
    featured: true
    hideStacks: false
    image: ../../assets/betrnk_thumbnail.jpg
    title: Betrnk Cage
    body: >-
      The Cage System is an internal project management and operations dashboard
      developed for streamlining workflows within Betrnk’s junket management
      ecosystem. As part of the frontend engineering team, I helped design and
      implement a dynamic interface that consolidates complex data and
      access-controlled operations into a single, intuitive platform.


      I was responsible for building modular, responsive UI components using Next.js and Tailwind CSS, integrated with Zustand for state management and React Hook Form for flexible form workflows. The system supports role-based access, dynamic permissions, and authenticated routing using NextAuth allowing secure and personalized access across multiple user tiers.
    stacks:
      - stack name: ReactJS
      - stack name: NextJS
      - stack name: TypeScript
      - stack name: Tailwind
      - stack name: ShadCN
      - stack name: Laravel
  - hidden: false
    featured: true
    hideStacks: false
    image: ../../assets/landscape-placeholder-e1608289113759.png
    title: Transport Ops
    body: "**Transport Ops** is a comprehensive logistics and operations management
      system designed to streamline and digitize daily transport operations
      within **SpanAsia**. The platform’s core purpose is to provide real-time
      visibility and centralized control over container movement, fleet
      coordination, and terminal logistics — ultimately enhancing operational
      efficiency and regulatory compliance across the organization. Transport
      OPS is integrated with **LogiNext**, enabling features like optimized
      route planning, real-time GPS tracking of trucks, and automated status
      updates for container movements."
    stacks:
      - stack name: .NET
      - stack name: .NET Blazor
      - stack name: KendoUI
      - stack name: MySQL
  - hidden: false
    featured: true
    hideStacks: false
    image: ../../assets/spanasia_thumbnail.jpg
    title: Span Asia
    link: https://www.spanasiacarrier.com/
    body: >-
      Philippine Span Asia Carrier Corporation (PSACC), a leading domestic
      shipping line in the Philippines. The goal of the project was to build a
      fast, accessible, and visually cohesive website that communicates the
      company’s services, vessel schedules, and shipping operations while
      remaining easy to maintain through a lightweight content management
      system.


      I led the creation of a custom design system using Radix UI primitives, before the emergence of frameworks like ShadCN. 
    stacks:
      - stack name: ReactJS
      - stack name: TypeScript
      - stack name: SCSS
      - stack name: RadixUI
      - stack name: Umbraco CMS
      - stack name: GraphQL
  - hidden: false
    featured: true
    hideStacks: false
    image: ../../assets/jfe_thumbnail.jpg
    title: JFE Engineering
    link: https://jfem.com.my/
    body: >-
      
      A Shopify storefront built on a customized Liquid theme, extending an existing base theme architecture. Development was accelerated using Augment Code as an AI-assisted coding tool to modify theme templates, sections, and snippets. Customizations include tailored Liquid template logic, custom CSS/SCSS styling, and JavaScript enhancements integrated within Shopify's theme structure. The theme leverages Shopify's section schema for merchant-configurable components while maintaining compatibility with Shopify's Online Store 2.0 framework.
    stacks:
      - stack name: ReactJS
      - stack name: TypeScript
      - stack name: SCSS
      - stack name: Netlify CMS
      - stack name: GraphQL
certificates:
  - hidden: false
    title: Introduction to Agent Skills
    issuer: Anthropic
    date: April 2026
    link: /certificates/anthropic-agent-skills.pdf
    body: Certificate of completion covering the design, packaging, and
      orchestration of Claude agent skills.
  - hidden: false
    title: Claude with the Anthropic API
    issuer: Anthropic
    date: April 30, 2026
    link: /certificates/anthropic-claude-api.pdf
    body: Certificate of completion covering building applications with the
      Anthropic API — messages, tool use, streaming, and prompt engineering.
  - hidden: false
    title: Claude Code in Action
    issuer: Anthropic
    date: April 30, 2026
    link: /certificates/anthropic-claude-code-in-action.pdf
    body: Certificate of completion covering hands-on use of Claude Code for
      real-world software engineering workflows.
  - hidden: false
    title: Introduction to Model Context Protocol
    issuer: Anthropic
    date: April 30, 2026
    link: /certificates/anthropic-mcp.pdf
    body: Certificate of completion covering the fundamentals of the Model
      Context Protocol (MCP) for connecting AI assistants to tools and data
      sources.
socials:
  - image: ../../assets/github-logo.svg
    link: https://github.com/aarondotdev
    title: Github
  - image: ../../assets/linkedin-logo.svg
    title: LinkedIn
    link: https://www.linkedin.com/in/aaronmlbnn/
testimonials:
  - featured: true
    name: Gared Amoranto
    role: QA Engineer
    company: BK Keyforce
    date: 2026-03-04
    photo: null
    body: Working with Aaron for the past four months has made my life so much
      easier. They handle everything from the behind-the-scenes logic to the
      parts our customers actually see. They are proactive, easy to talk to, and
      they consistently deliver great work on time. I can’t recommend them
      enough.
  - featured: true
    name: Lei Marie Luces
    role: UI/UX Designer
    company: BK Keyforce
    date: 2026-03-04
    photo: null
    body: It was a great opportunity for me to work with Aaron. He’s one of the
      front-end developers I frequently collaborate with. He works quickly and
      delivers high-quality output. He also enjoys sharing the latest trends and
      updates in development technology, which makes working with him even more
      inspiring.
  - featured: true
    name: Roel Reyes
    role: QA Engineer
    company: BK Keyforce
    date: 2026-03-04
    photo: null
    body: Working with Aaron is a very smooth experience. As the front-end developer
      I've worked with since joining the company, he consistently delivers
      high-quality features. I encounter very few bugs in his work, which allows
      me to test and validate his developments quickly and efficiently.
  - featured: true
    name: Sheena Santos
    role: Backend Engineer
    company: BK Keyforce
    date: 2026-03-04
    photo: null
    portfolio_link: ""
    body: He is a highly skilled Frontend Developer who consistently delivers clean,
      responsive, and user-friendly interfaces.
  - featured: true
    name: Jade Soriano
    role: Senior Backend Engineer
    company: BK Keyforce
    date: 2026-03-04
    photo: null
    body: Working with Aaron has been a great experience. He's the kind of developer
      you can throw any problem at and trust he'll figure it out. Really solid
      with both frontend and backend, and he genuinely cares about writing good
      code, not just code that works, but code that's easy to maintain. He's
      also just a good person to work with, always willing to help out and share
      what he knows. Highly recommend him.
    portfolio_link: https://jadessoriano.github.io/me/
  - featured: false
    name: Jade Soriano
    role: Senior Backend Engineer
    company: BK Keyforce
    date: 2026-03-04
    photo: null
    body: Working with Aaron has been a great experience. He's the kind of developer
      you can throw any problem at and trust he'll figure it out. Really solid
      with both frontend and backend, and he genuinely cares about writing good
      code, not just code that works, but code that's easy to maintain. He's
      also just a good person to work with, always willing to help out and share
      what he knows. Highly recommend him.
  - featured: true
    name: Jeffrey Alteza
    role: Senior Backend Software Engineer
    company: Tech Company
    date: 2026-03-04
    photo: ""
    body: I’ve had the pleasure of working with a highly skilled Frontend Engineer
      who specializes in React.js and Next.js. He consistently delivers fast,
      scalable, and user-friendly web applications with clean, maintainable
      code. His attention to detail and strong understanding of modern frontend
      best practices ensure every project is both visually polished and
      performance-driven. Beyond his technical expertise, he’s reliable,
      proactive, and great to collaborate with. I highly recommend him to anyone
      looking for a talented and dedicated frontend developer.
  - featured: true
    name: Jobelle Banez
    role: Mobile Application Developer
    company: BK Keyforce
    date: 2026-03-04
    photo: ""
    body: I’ve had the opportunity of working with Aaron for the past year, and he’s
      been a standout front-end developer on our team. What sets him apart is
      his genuine passion for his craft — he doesn’t just get the job done, he
      cares deeply about the quality of his work. He’s a fast learner and always
      eager to learn from others, which shows his humility and drive to grow.
      Beyond his technical skills, Aaron is always willing to share his
      knowledge and lend a hand to his teammates, making everyone around him
      better. Any team would be lucky to have him.
  - featured: false
    name: Placeholder
    role: "-"
    company: "-"
    date: 2000-01-01
    photo: ""
    body: "-"
footer:
  body: Built with **GatsbyJS**, **NetlifyCMS** and **Tailwind CSS**, deployed
    with Netlify.
---
