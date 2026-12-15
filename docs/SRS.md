# Astramind Agency Website — সফটওয়্যার রিকোয়ারমেন্টস স্পেসিফিকেশন (SRS)

**ডকুমেন্ট সংস্করণ:** ০.১ (খসড়া)  
**তারিখ:** ১৪ ডিসেম্বর ২০২৬  
**প্রজেক্ট:** Astramind Agency-এর public website ও content backend  
**ভাষা:** বাংলা

## ১. উদ্দেশ্য ও সারসংক্ষেপ

এই SRS-এ Astramind Agency-এর জন্য একটি দ্রুত, সার্চ-ইঞ্জিন বান্ধব, responsive এবং স্বতন্ত্র animation-সহ agency website তৈরির চাহিদা নির্ধারণ করা হয়েছে। রেফারেন্স হিসেবে [Astramind-এর public website](https://astramind.de/) পর্যবেক্ষণ করা হয়েছে। সেখানে agency-র সেবা, কাজের প্রক্রিয়া, portfolio, customer testimonial, FAQ, contact/offer CTA এবং footer-এ company links আছে। প্রস্তাবিত সাইটে ওই ধরনের তথ্য-প্রবাহ থাকবে; পাশাপাশি YouTube promotional ও showcase video দেখানোর আলাদা section থাকবে।

বর্তমান repo-তে Next.js ও Express/Prisma ভিত্তি আছে, কিন্তু frontend-এর মূল পেজটি এখনো starter/architecture পরিচিতি পেজ। Backend-এ বর্তমানে authentication boilerplate আছে; services, projects, videos, site settings বা inquiry পরিচালনার feature নেই। অতএব এই SRS-কে বিদ্যমান বাস্তব feature-এর তালিকা নয়, কাঙ্ক্ষিত product-এর specification হিসেবে পড়তে হবে।

## ২. প্রকল্পের লক্ষ্য

১. সম্ভাব্য client-কে agency-র সেবা, কাজের মান, প্রক্রিয়া ও ফলাফল দ্রুত বোঝানো।
২. Portfolio ও ভিডিওর মাধ্যমে বাস্তব কাজ এবং promotional content উপস্থাপন করা।
৩. Contact/quote request-এর মাধ্যমে lead সংগ্রহ করা।
৪. Public page দ্রুত লোড করানো, SEO-তে indexযোগ্য রাখা এবং mobile-এ সমানভাবে ব্যবহারযোগ্য করা।
৫. ভবিষ্যতে admin যেন logo/brand asset, projects, footer-এর তথ্য এবং ভিডিও update করতে পারেন—এমন data model ও API-র পথ রাখা।

## ৩. পরিধি ও পর্যায়

### ৩.১ প্রথম পর্যায়ে অন্তর্ভুক্ত

- Public-facing website, responsive navigation এবং footer।
- Home, Services, Service detail, Portfolio, Project detail, About, Contact, Videos, Privacy ও Terms page।
- Services, projects, testimonials, FAQ, process, site settings এবং published videos public API থেকে পড়া।
- Contact/quote inquiry form এবং server-side validation।
- YouTube video gallery ও video detail/modal বা watch-page behavior।
- SEO metadata, sitemap, robots, structured data-এর ভিত্তি, social sharing metadata।
- GSAP-ভিত্তিক purposeful page/section animation, reduced-motion fallback এবং performance/accessibility controls।
- Backend API, PostgreSQL/Prisma data models, request validation, logging, error handling এবং deployment configuration।
- কনটেন্ট তৈরি ও update করার জন্য database/API foundation; seed data বা controlled database workflow দিয়ে content populate করা যাবে।

### ৩.২ ভবিষ্যৎ পর্যায়ে; প্রথম পর্যায়ে UI নির্মাণ নয়

- Admin dashboard, login screen ও dashboard navigation।
- Admin form থেকে logo/brand setting, project, footer তথ্য এবং YouTube video যোগ/পরিবর্তন/প্রকাশ/আর্কাইভ করা।
- Admin role/permission UI, media upload, audit log এবং publish preview।

Admin-সম্পর্কিত content/API requirements পরবর্তী পর্যায়ের জন্য সংরক্ষিত। প্রথম পর্যায়ে public endpoints-এ কোনো admin mutation endpoint প্রকাশ করা যাবে না।

### ৩.৩ আপাতত scope-এর বাইরে

- অনলাইন payment, e-commerce checkout বা client portal।
- YouTube-এ ভিডিও আপলোড; এই feature কেবল YouTube URL/video ID সংরক্ষণ ও embed দেখাবে।
- স্বয়ংক্রিয় CRM, email marketing বা third-party analytics integration (প্রয়োজন নিশ্চিত হলে আলাদা change request)।
- একাধিক ভাষার content management; বাংলা SRS হলেও website-এর চূড়ান্ত ভাষা/ভাষাগুলো stakeholder-কে নির্ধারণ করতে হবে।

## ৪. ব্যবহারকারী ও ভূমিকা

| ভূমিকা | কাজ | প্রথম পর্যায় |
|---|---|---|
| Visitor / সম্ভাব্য client | সেবা, case study, video দেখা; inquiry পাঠানো | অন্তর্ভুক্ত |
| Content administrator | brand, project, footer ও video content update | Admin UI পরবর্তী পর্যায়ে |
| System operator | deploy, backup, monitoring, secrets ও incident পরিচালনা | অপারেশনাল দায়িত্ব |

Public visitor-এর account আবশ্যক হবে না। Inquiry পাঠাতে account লাগবে না।

## ৫. সাইটের কাঠামো ও পেজের চাহিদা

### ৫.১ Home (`/`)

- Brand/logo-সহ responsive header, primary navigation এবং স্পষ্ট contact/quote CTA।
- Hero section: agency positioning, সংক্ষিপ্ত value proposition এবং primary/secondary CTA।
- Services overview, process steps, featured projects, testimonials ও FAQ।
- Video showcase section; নির্ধারিত video-গুলো thumbnail, title ও short description-সহ।
- শেষের conversion CTA এবং পূর্ণ footer।
- Section-গুলোতে scroll reveal, restrained transitions ও visual hierarchy থাকবে; সবকিছু একসঙ্গে নড়াচড়া করবে না।

### ৫.২ Services (`/services`, `/services/[slug]`)

- সেবাগুলো card/list আকারে দেখাবে।
- Detail page-এ service overview, benefits, scope/approach, related project এবং inquiry CTA থাকবে।
- অজানা slug-এ branded 404 দেখাবে।

### ৫.৩ Portfolio (`/portfolio`, `/portfolio/[slug]`)

- Published project card-এ title, cover, category/service, short summary দেখাবে।
- Project detail-এ client/industry (প্রকাশযোগ্য হলে), challenge, solution, deliverables/technology, gallery/video link ও outcome থাকবে।
- Category filter থাকলে তা keyboard ও mobile-এ ব্যবহারযোগ্য হবে; filter URL/query-তে প্রতিফলিত করা যেতে পারে।
- Empty, loading, error এবং no-result state থাকবে।

### ৫.৪ Videos (`/videos` এবং Home section)

- Admin-curated YouTube video-গুলো responsive grid/list-এ দেখাবে।
- প্রতিটি item-এ thumbnail, title, description, category/tag, publish date (যদি দেওয়া থাকে), duration (ঐচ্ছিক) ও YouTube link থাকবে।
- প্রথম render-এ সব video iframe load হবে না; click/interaction বা viewport-এ এলে player লোড হবে।
- User স্পষ্টভাবে video চালু না করা পর্যন্ত autoplay/sound হবে না।
- Video unavailable/private/deleted হলে fallback thumbnail ও YouTube link দেখাবে।

### ৫.৫ About, Contact, Legal ও Footer

- About page-এ agency পরিচিতি, differentiators, process/team content (যে তথ্য client সরবরাহ করবে) থাকবে।
- Contact page-এ inquiry form এবং কনফিগার করা email/phone/social/contact details থাকবে।
- Footer-এ logo/brand, সংক্ষিপ্ত পরিচিতি, navigation/service links, contact info, social links, copyright ও legal links থাকবে।
- Privacy/Terms page প্রকাশের আগে প্রকৃত business ও jurisdiction অনুযায়ী policy text অনুমোদন করতে হবে; placeholder legal copy production-এ যাবে না।

## ৬. Functional requirements

### ৬.১ Public content

- **FR-01:** Visitor কোনো login ছাড়াই published page ও content দেখতে পারবেন।
- **FR-02:** Website সব নির্ধারিত breakpoint-এ header, menu, content grid ও footer মানিয়ে দেখাবে। Mobile menu open/close, Escape ও outside interaction-এ সঠিকভাবে কাজ করবে।
- **FR-03:** Home page server-rendered/প্রাক-উৎপন্ন HTML-এ মূল heading, service ও project summary দেবে, যাতে search engine এবং JavaScript-বিহীন preview-তে মূল content থাকে।
- **FR-04:** Service, project, testimonial, FAQ, process, site setting এবং video content API/model-এ পৃথকভাবে পরিচালনাযোগ্য হবে। Draft/archived content public API-তে আসবে না।
- **FR-05:** Projects, services ও videos-এর list/detail view slug বা স্থিতিশীল ID দিয়ে চিহ্নিত হবে। Slug unique হবে।
- **FR-06:** Video record-এ raw embed HTML নয়, validated YouTube video ID বা canonical URL রাখা হবে। Thumbnail fallback এবং embed source নির্দিষ্ট YouTube domains-এ সীমাবদ্ধ থাকবে।
- **FR-07:** Contact form name, email, service interest (ঐচ্ছিক), budget/timeline (ঐচ্ছিক), message এবং privacy acknowledgement নেবে। Server-side validation, spam/rate limit protection ও clear success/error response থাকবে।
- **FR-08:** Form submit হলে inquiry database-এ সংরক্ষিত হবে; duplicate/spam ঠেকানোর ব্যবস্থা থাকবে। Notification email পরবর্তী integration হিসেবে configurable হবে।
- **FR-09:** প্রতিটি পেজে loading, error, not-found এবং empty state থাকবে; error message-এ গোপন server তথ্য প্রকাশ হবে না।
- **FR-10:** Brand logo, project তথ্য, footer-এর company/contact/social links এবং video তালিকা database/API-তে editable content হিসেবে রাখা হবে। প্রথম পর্যায়ে update হবে seed/নিয়ন্ত্রিত backend workflow দিয়ে; admin UI পরবর্তী পর্যায়ে।

### ৬.২ ভবিষ্যৎ Admin content management requirements

- **FR-11:** অনুমোদিত admin logo/brand asset এবং footer text/contact/social link পরিবর্তন, preview এবং publish করতে পারবেন।
- **FR-12:** Admin project তৈরি, সম্পাদনা, publish/unpublish ও archive করতে পারবেন; slug conflict এবং required field validation থাকবে।
- **FR-13:** Admin YouTube URL দিয়ে video যোগ করবেন; backend ID extract/validate করবে এবং title, description, thumbnail override, category, sort order ও publish status সম্পাদনাযোগ্য হবে।
- **FR-14:** Admin-এর create/update/delete/publish action-এর জন্য authentication, role check, validation এবং audit record থাকবে।

এই requirements-গুলো সংরক্ষিত; admin UI পরবর্তী পর্যায় অনুমোদিত না হওয়া পর্যন্ত implement হবে না।

## ৭. প্রস্তাবিত তথ্য মডেল

সব টেবিলে UUID primary key, `createdAt`, `updatedAt` থাকবে। Public content-এ `status` (`DRAFT`, `PUBLISHED`, `ARCHIVED`) ও প্রয়োজনমতো `publishedAt` থাকবে। Slug unique index হবে।

| Entity | মূল field ও সম্পর্ক |
|---|---|
| `SiteSetting` | `key`, structured `value` JSON; logo URL/alt, brand text, footer intro, address, email, phone, social links, copyright. অনুমোদিত key তালিকা থাকবে। |
| `Service` | `title`, unique `slug`, `summary`, `body`/structured sections, icon/image, SEO fields, `sortOrder`, `status` |
| `Project` | `title`, unique `slug`, `summary`, `clientName` (ঐচ্ছিক), `industry`, `challenge`, `solution`, `outcome`, cover/gallery, `serviceIds`/join relation, tags, `sortOrder`, `status` |
| `Testimonial` | `quote`, `personName`, `role`, `company`, avatar (ঐচ্ছিক), `sortOrder`, `status`, consent/source note (internal) |
| `Faq` | `question`, `answer`, `category`/page key, `sortOrder`, `status` |
| `ProcessStep` | `title`, `description`, `stepNumber`, optional icon, `status` |
| `Video` | `title`, `youtubeVideoId`, canonical URL (ঐচ্ছিক), `description`, `category`, `thumbnailUrl` (ঐচ্ছিক override), `publishedAt`, `sortOrder`, `status` |
| `Inquiry` | `name`, `email`, optional `service`, `budget`, `timeline`, `message`, `consentAt`, `status` (`NEW`/`IN_PROGRESS`/`CLOSED`), `source`, created time |
| `User` | বিদ্যমান auth model; admin পর্যায়ে least privilege role/status, login controls ও audit mapping যাচাই করতে হবে |

**Media storage:** প্রথম পর্যায়ে project/logo assets-এর জন্য deploy-এ স্থিতিশীল object storage/CDN URL গ্রহণ করা হবে। Local filesystem-এ production upload রাখা যাবে না। Media upload provider, file-size/type limits ও transformation নীতিমালা admin phase-এর আগে নির্বাচন করতে হবে।

## ৮. Backend/API requirements

### ৮.১ Stack ও architecture

- Node.js, Express, TypeScript, Prisma ORM, PostgreSQL—বর্তমান repo pattern-এর সঙ্গে সামঞ্জস্য রেখে।
- Route → controller → service → Prisma/data layer বিভাজন; request/response schema Zod দিয়ে validate হবে।
- Versioned prefix সুপারিশ: `/api/v1`। Success/error response consistent হবে; production error-এ stack trace থাকবে না।
- Config/environment validation startup-এ হবে। Secrets source control-এ রাখা যাবে না।

### ৮.২ Public endpoint প্রস্তাব

| Method | Endpoint | কাজ |
|---|---|---|
| GET | `/api/v1/site-settings` | অনুমোদিত public brand/footer settings |
| GET | `/api/v1/services` | published services; pagination/order/filter ঐচ্ছিক |
| GET | `/api/v1/services/:slug` | service detail |
| GET | `/api/v1/projects` | published projects; page/limit/category filter |
| GET | `/api/v1/projects/:slug` | project detail |
| GET | `/api/v1/testimonials` | published testimonials |
| GET | `/api/v1/faqs` | published FAQ, page/category filter |
| GET | `/api/v1/process-steps` | ordered published process steps |
| GET | `/api/v1/videos` | published videos; page/limit/category filter |
| GET | `/api/v1/videos/:slug-or-id` | প্রয়োজন হলে video detail |
| POST | `/api/v1/inquiries` | validated inquiry সংরক্ষণ |
| GET | `/health` | health/readiness check; secret বা DB credentials নয় |

Admin CRUD endpoints future phase-এ protected `/api/v1/admin/...` namespace-এ আসবে; public routes কখনো write operation দেবে না।

### ৮.৩ API আচরণ ও নিরাপত্তা

- List response-এ pagination metadata এবং stable sorting থাকবে। Query parameter allowlist হবে।
- `Cache-Control`, `ETag` বা `Last-Modified` public GET-এ ব্যবহার করা যাবে। Mutation হলে সংশ্লিষ্ট content cache purge/revalidation হবে।
- CORS allowlist-এ কেবল নির্দিষ্ট deployed frontend origin থাকবে; production-এ arbitrary origin প্রতিফলিত করা যাবে না।
- Inquiry endpoint-এ IP/email ভিত্তিক rate limit, honeypot বা সমমানের spam control, input length limit এবং server-side validation থাকবে। IP retention প্রয়োজন ও privacy policy অনুযায়ী সীমিত হবে।
- SQL/HTML injection ঠেকাতে Prisma parameterization, React escaping এবং rich text allowlist sanitizer ব্যবহার হবে। Raw arbitrary HTML গ্রহণ করা যাবে না।
- Password/token নিরাপদে পরিচালনা, secure HTTP-only SameSite cookie, HTTPS, CSRF বিবেচনা, secret rotation ও authentication rate limit নির্ধারণ করতে হবে। Public signup প্রয়োজন না হলে বন্ধ থাকবে; প্রথম admin seed/controlled provisioning দিয়ে তৈরি হবে।
- Existing backend-এ CORS callback সব origin-কে অনুমতি দিচ্ছে এবং registration route public; production release-এর আগে এই আচরণ tighten করতে হবে।

## ৯. Frontend ও UI/UX requirements

### ৯.১ প্রস্তাবিত প্রযুক্তি

- Next.js App Router, React, TypeScript, Tailwind CSS।
- shadcn/ui: প্রয়োজনমতো accessible primitives/components; design-কে default shadcn look-এ আটকে না রেখে tokens ও custom composition।
- TanStack Query v5: client-side API data cache, deduplication, retry ও invalidation-এর জন্য; সব content query client-only করে SSR/SEO নষ্ট করা যাবে না।
- Axios: API client; timeout, typed error mapping, credentials policy এবং environment-based base URL।
- Zod: frontend form feedback এবং backend request schema-র সামঞ্জস্য; frontend validation-কে server validation-এর বিকল্প ধরা যাবে না।
- GSAP: timeline/ScrollTrigger-এ নির্বাচিত hero/section animation; component lifecycle-এ `gsap.context()`/cleanup এবং route unmount-এ trigger cleanup।
- Lucide icons; Sonner শুধু user-action feedback-এর জন্য।

### ৯.২ Rendering, data ও cache

- Public marketing pages-এ Server Components/SSG/ISR/Next cache-কে default হিসেবে ব্যবহার করতে হবে। SEO-critical copy initial HTML-এ থাকবে।
- TanStack Query client-এ search/filter, interactive pagination, inquiry mutation বা client refresh প্রয়োজনীয় data-এর জন্য ব্যবহার হবে। Query key centralized ও entity-scoped হবে।
- Freshness-এর প্রয়োজন অনুযায়ী stale time নির্ধারণ করতে হবে: relatively stable content দীর্ঘ সময় cache; video/project update দ্রুত reflect করতে হলে revalidation/invalidation। Arbitrary cache duration নয়, content update flow দিয়ে মান নির্ধারণ।
- Public API cacheable হবে; inquiry response, user/auth data ও private content shared cache-এ রাখা যাবে না।
- Network failure-এ stale public content দেখানো যাবে যদি নিরাপদ ও সম্ভব হয়; form submit failure হলে user input হারানো যাবে না।
- Thumbnail/image-এ Next image optimization বা compatible CDN; width/height, responsive sizes ও lazy loading বাধ্যতামূলক (hero/LCP image ব্যতিক্রম হতে পারে)।

### ৯.৩ Design ও motion

- Distinctive visual identity: typography, color, spacing, shape, grid এবং art direction প্রকল্পের জন্য নির্ধারিত design tokens-এ বাঁধা থাকবে। কপি/বিভাগের বিন্যাস reference থেকে শেখা যেতে পারে, কিন্তু assets বা exact design হুবহু নকল নয়।
- Animation storytelling ও hierarchy-কে সহায়তা করবে: hero reveal, section entrance, subtle card interaction, process progress, portfolio transition। Scroll hijack, දිर्घ intro blocker, excessive parallax বা সব element-এ motion নয়।
- Transform/opacity-কে অগ্রাধিকার; layout-thrashing property ও বড় blur/filter animation সীমিত। `will-change` কেবল প্রয়োজনীয় সময়ে।
- `prefers-reduced-motion: reduce`-এ nonessential movement বন্ধ/সরল হবে। সব তথ্য animation ছাড়াও বোঝা যাবে।
- GSAP client boundary ছোট থাকবে; page-এর বাকি অংশ Server Component থাকবে। Animation bundle split/lazy-load এবং mobile/low-power fallback থাকবে।
- Keyboard focus, hover-এর বিকল্প, focus-visible style এবং contrast বজায় থাকবে।

## ১০. Non-functional requirements

### ১০.১ Performance

- Mobile-এ বাস্তব ব্যবহারযোগ্যতা অগ্রাধিকার; production-এ Core Web Vitals লক্ষ্য: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 (75th percentile field data)।
- Initial load-এ YouTube iframe ও ভারী GSAP logic এড়িয়ে চলতে হবে; thumbnail-first playback এবং code splitting ব্যবহার করতে হবে।
- Font subset/preload, image size, bundle size এবং third-party script সীমিত করতে হবে।
- API list endpoint paginated; N+1 query এড়ানো; DB index slug/status/publishedAt/order/filter অনুযায়ী।

### ১০.২ Accessibility

- WCAG 2.2 AA লক্ষ্য: semantic landmarks, heading order, keyboard access, visible focus, form label/instructions, error announcement, contrast ও alt text।
- Video player accessible title/caption support (YouTube-এ caption থাকলে), keyboard controls এবং descriptive link label।
- Motion reduced preference-এ মানবে; status শুধুমাত্র color/motion দিয়ে বোঝানো যাবে না।

### ১০.৩ SEO ও discoverability

- প্রতি route-এ unique title, description, canonical URL, Open Graph/Twitter metadata।
- XML sitemap-এ published pages/projects/services; `robots.txt`-এ সঠিক policy।
- Service/Organization/Breadcrumb/Video schema প্রযোজ্য হলে validated JSON-LD; hidden/inaccurate data নয়।
- Slug, redirect ও 404 behavior নির্দিষ্ট; draft content index হবে না। Bengali content হলে `lang`/locale সঠিক হবে; চূড়ান্ত language strategy confirm করতে হবে।

### ১০.৪ Reliability ও maintainability

- Database backup/restore পদ্ধতি এবং migration workflow থাকবে; production-এ ad hoc `db push` নয়, versioned migrations।
- Structured logs-এ correlation/request ID থাকবে, কিন্তু password, token বা full inquiry message লগ হবে না। Error monitoring/uptime alert deployment-এর আগে configure করতে হবে।
- Dev/staging/production environment আলাদা; `.env` এবং upload credentials repository-তে commit হবে না।
- Type-safe API response ও shared contract যাচাই সম্ভব হলে OpenAPI document বা generated client দিয়ে করা হবে।

## ১১. Animation, cache ও content update flow

১. Public page request-এ Next.js published content server-side fetch/render করবে।
২. Server/data cache ও browser cache policy response header/Next revalidation-এর মাধ্যমে নিয়ন্ত্রিত হবে।
৩. Client interaction দরকার হলে TanStack Query hydrated data ব্যবহার করবে; duplicate fetch এড়াবে।
৪. ভবিষ্যৎ admin কোনো content publish/update করলে সংশ্লিষ্ট entity tag/path revalidate হবে এবং client cache invalidation হবে।
৫. GSAP animation hydration-এর পরে mount হবে; animation কেবল visual enhancement, content render-এর dependency নয়।

## ১২. প্রধান user flow

### Visitor থেকে lead

Home → Service/Project/Video দেখা → Contact/quote CTA → Inquiry form পূরণ → Client-side validation → POST API server validation ও rate limit → success confirmation → Inquiry record সংরক্ষণ। Failure হলে field values থাকবে ও retry করা যাবে।

### Portfolio browsing

Portfolio list → project filter বা card select → project detail → related service/video → CTA। Invalid slug-এ not-found page।

### Video দেখা

Home video teaser বা Videos page → thumbnail/card নির্বাচন → consent/interaction-এর পর YouTube iframe load → watch/YouTube link fallback।

### ভবিষ্যৎ admin content update

Authenticated admin → authorized content form → validation/preview → publish → audit event → path/data cache revalidation। এই flow-এর dashboard ও UI প্রথম পর্যায়ের scope নয়।

## ১৩. গ্রহণযোগ্যতার মানদণ্ড

- **AC-01:** Home, service, portfolio, video, about, contact এবং legal page desktop/tablet/mobile-এ সঠিক content hierarchy-সহ ব্যবহারযোগ্য।
- **AC-02:** SEO-critical title, heading ও content JavaScript চালুর আগেই HTML response-এ পাওয়া যায়।
- **AC-03:** Public API শুধু published record দেয় এবং list endpoint deterministic sorting/pagination দেয়।
- **AC-04:** YouTube ভিডিও click না করা পর্যন্ত iframe request শুরু হয় না; autoplay/sound নেই; unavailable video fallback আছে।
- **AC-05:** Inquiry server-side invalid input reject করে, spam/rate limit প্রয়োগ করে, সঠিক record রাখে এবং success/error state দেয়।
- **AC-06:** Motion-reduced setting-এ essential content ও navigation স্বাভাবিকভাবে কাজ করে; animation navigation বা form completion আটকায় না।
- **AC-07:** Public content update-এর পর নির্ধারিত revalidation window-এ নতুন content দেখা যায়; inquiry/private content shared cache-এ প্রকাশিত হয় না।
- **AC-08:** Production CORS allowlist, HTTPS, secret handling ও public registration policy যাচাই করা হয়েছে।
- **AC-09:** Keyboard-only visitor menu, links, form, FAQ controls ও video controls ব্যবহার করতে পারেন।
- **AC-10:** Admin dashboard scope-বহির্ভূত থাকলেও ভবিষ্যৎ admin requirements ও API security boundary স্পষ্ট এবং unauthenticated write endpoint নেই।

## ১৪. প্রস্তাবিত যাচাই ও test coverage

- Unit: validation schemas, YouTube ID parsing, slug/content mapping, cache key ও business rules।
- API integration: public published/draft filtering, pagination, inquiry validation/rate-limit, auth guard, CORS policy, error format।
- UI integration: loading/error/empty state, filter, video click-to-load, form error/success এবং query invalidation।
- E2E: home → service/project/video → inquiry flow; mobile menu; keyboard navigation; reduced motion; invalid route।
- Quality gate: typecheck/lint/build, automated accessibility scan এবং representative desktop/mobile visual review। Production-এর আগে Core Web Vitals field/lab review।

## ১৫. ঝুঁকি ও নির্ভরতা

- **কনটেন্ট নির্ভরতা:** প্রকৃত service copy, project outcome, logo, footer contact, testimonial permission এবং YouTube video list সরবরাহ না পেলে placeholder ব্যবহার করতে হবে; placeholder production-এ নিষিদ্ধ।
- **Reference identity:** একাধিক “Astramind” website আছে। এই খসড়ায় `astramind.de`-কে reference ধরা হয়েছে কারণ সেটি web agency এবং এর public page-এ portfolio/services/process/testimonial/FAQ আছে। এটি যদি ভুল reference হয়, final page list ও copy direction সংশোধন করতে হবে।
- **Admin timing:** CMS বাদ থাকলেও শুরুতে content কে কীভাবে যোগ/পরিবর্তন করবে তা নির্ধারণ করতে হবে। Interim data entry workflow না থাকলে published content update কঠিন হবে।
- **YouTube dependency:** privacy, embed availability, cookie behavior, autoplay policy ও external availability-এর উপর player নির্ভরশীল; fallback link/thumbnail রাখতে হবে।
- **Animation বনাম performance/accessibility:** খুব বেশি motion mobile, low-power device, reduced-motion user এবং Core Web Vitals ক্ষতিগ্রস্ত করতে পারে; প্রতিটি animation-এর UX rationale ও fallback দরকার।
- **Legal content:** Privacy/Terms-এর চূড়ান্ত বিষয়বস্তু ব্যবসার বাস্তব কার্যক্রম ও প্রযোজ্য আইনের ভিত্তিতে অনুমোদিত হতে হবে।

## ১৬. সিদ্ধান্ত বাকি

1. Website-এর primary language বাংলা, ইংরেজি, জার্মান—নাকি bilingual হবে?
2. “Astramind agency website” বলতে কি [astramind.de](https://astramind.de/) বোঝানো হয়েছে?
3. প্রকৃত brand logo, color/font preference ও reference design কতটা কাছাকাছি হবে?
4. Contact form inquiry কোথায় পাঠাবে—শুধু DB, email notification, নাকি নির্দিষ্ট CRM?
5. Video-তে কোন category, featured limit, sort order ও dedicated detail page দরকার?
6. Project gallery/logo/video assets কোথায় host করা হবে এবং admin panel কোন পর্যায়ে শুরু হবে?
7. Hosting target, domain, database provider, analytics/consent requirement কী?

## ১৭. পর্যবেক্ষণের সূত্র ও repo baseline

- Public reference: [Astramind agency homepage](https://astramind.de/) — home content structure, services, process, portfolio, testimonials, FAQ, CTA ও footer পর্যবেক্ষণের ভিত্তি।
- Repository baseline: `frontend/`-এ Next.js App Router, React, TanStack Query, Axios, Zod, Tailwind CSS আছে; বর্তমান `page.tsx` starter content দেখায়। shadcn/ui ও GSAP dependency এখনও নেই।
- `backend/`-এ Express, TypeScript, Prisma/PostgreSQL, JWT/auth middleware boilerplate আছে; বর্তমান Prisma schema-তে User model রয়েছে এবং route-গুলো auth-এ সীমিত। Public content/inquiry model ও route এখনও তৈরি হয়নি।
