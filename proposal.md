# Dot Bookstore: Website Overhaul Proposal

**Author:** Demiana Dakran · **Group:** 3 · **Date:** 1 January 2027

## 1. Today’s site and three audit problems

The live prototype is a responsive single-page bookstore with Home, Books, About, a sample searchable catalogue, and a Notify me form. The form currently shows a front-end confirmation only; it does not save or send subscriptions. The audit found three issues: render-blocking Google Fonts and a 1,264 ms critical request chain (Performance); insufficient contrast in `p.hero-text` and text in the hero illustration (Accessibility); and a missing `favicon.ico` returning 404 (Best Practices).

## 2. Lighthouse audit

**URL:** https://demianadakran98.github.io/dot-bookstore-page/  
**Test:** Chrome DevTools Lighthouse · Mobile · 1 January 2027

| Category | Score | Finding | Fix |
|---|---:|---|---|
| Performance | 99 | Google Fonts render-blocks (about 800 ms); critical request chain is 1,264 ms; static assets have a 10-minute cache TTL. | Use `font-display: swap`, reduce font variants, and set longer caching for versioned assets. |
| Accessibility | 96 | Contrast failure affects `p.hero-text` and text in the hero illustration. | Adjust text/background colors to meet WCAG AA contrast and manually recheck readability. |
| Best Practices | 96 | `favicon.ico` returns 404 in the browser console. | Add a valid favicon and verify its path. |
| SEO | 100 | No failed SEO audit appears in the captured report. | Preserve the title and meta description as new catalogue pages are added. |

**Lighthouse evidence — overall scores:**

![Lighthouse mobile scores](images/lighthouse-before.png)

Additional evidence: [Render-blocking request](images/performance-render-blocking.png) · [Network dependency tree](images/performance-network-dependency.png) · [Cache lifetimes](images/performance-cache-lifetimes.png) · [Contrast failure](images/accessibility-contrast.png) · [Favicon 404](images/best-practices-favicon.png)

## 3. Measurable goals

- Maintain **Performance 95+** on Mobile after adding the catalogue and API.
- Improve **Accessibility from 96 to 100**, including contrast and keyboard/form checks.
- Improve **Best Practices from 96 to 100** by fixing the favicon and avoidable console errors.

## 4. Proposed pages and features

The About page can remain static because its content changes infrequently. The catalogue may begin with local sample data, but production book details and availability should come from an API and database so staff can update them without editing page code. Notify me requires a backend API and database to validate and store subscriptions or deliver them to the bookstore team; a front-end-only confirmation is not enough. A hybrid architecture therefore keeps informational pages lightweight while using full-stack services for catalogue data and notifications.

## 5. Tools

- **Front end:** semantic HTML, CSS, and JavaScript.
- **Backend:** Node.js and Express REST API.
- **Database:** store books, availability, and notification subscriptions.
- **Quality/workflow:** Chrome Lighthouse, DevTools, Git, and GitHub pull requests.
- **Hosting:** GitHub Pages for static pages; a suitable backend host for the API and database.

## 6. Delivery phases

1. **Foundation:** finalize responsive page structure, accessibility, metadata, and performance; fix contrast and favicon.
2. **Catalogue:** define the book data model, connect the UI to the API/database, and add search, filters, availability, and loading/error states.
3. **Notifications and release:** build and test the Notify me API, validate and securely store requests, connect them to the bookstore team, and run final quality checks.

## 7. Git and collaboration

Keep `main` deployable. Each developer creates a short-lived feature or fix branch, makes focused commits, and pushes it to GitHub. They open a pull request with a clear description and test evidence; a teammate reviews it, comments or requests changes, and the author pushes a fix to the same branch. Merge after review and required checks pass rather than committing directly to `main`.

## 8. Risks and responses

- **Service outage:** provide loading/error states, a retry path, and monitoring so customers are not left without feedback.
- **Exposure of email addresses:** validate on the server, use HTTPS, restrict database access, and store only necessary data under a retention policy.

## Part A answers

### 1. Static site or full-stack app?

A static site serves prebuilt HTML, CSS, and JavaScript, so it suits content that rarely changes and does not need user-specific data. The About page can remain static because it mainly explains the bookstore. The catalogue should use an API and database in production so staff can update books and availability without editing page code. Notify me needs a backend API and database because submissions must be validated and stored or delivered to the bookstore team.

### 2. Three important problems on the old site

The slow mobile experience is important because the old-site brief reports a 7.8-second Largest Contentful Paint and a 2.4 MB hero image, which can make visitors leave before the page loads. I would compress and resize the image, use a modern format, and serve responsive image sizes. Low-contrast text and book covers without alt text make the site harder for visitors with low vision or those using assistive technology; I would improve contrast and add meaningful alt text. Loading over HTTP does not protect visitors’ connections, so I would deploy over HTTPS and redirect HTTP traffic.

### 3. Build order and Git/GitHub workflow

First, build the responsive page structure and shared design system because every feature depends on a usable, accessible interface. Second, build the catalogue API and database integration so book details and availability come from maintained data. Third, build Notify me storage and delivery, then test the complete request flow before release. Developers should use separate feature branches, open pull requests, review one another’s changes, address comments, and merge only after approval and checks pass.
