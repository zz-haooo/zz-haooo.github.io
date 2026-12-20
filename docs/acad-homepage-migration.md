# AcadHomepage layout migration

The new layout adapts the typography, palette, sticky author sidebar and single-page navigation of [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io) (MIT, Yi Ren). Its license is preserved in `licenses/AcadHomepage.txt`. The layout is implemented with modern CSS Grid and native browser controls; the existing Jekyll 4 and Jekyll-Scholar build remains in place.

## Edit content

- Biography and service: `_pages/about.md` (existing content preserved).
- Publications: `_bibliography/papers.bib` remains the single source of truth. All author ordering, annotations, abstracts and original venue text are preserved. The homepage shows selected first-author or co-first-author papers; `/publications/` keeps the full searchable list.
- News: `_news/*.md`; timezone is explicitly Asia/Shanghai.
- Projects: `_projects/*.md`; Meta-Team keeps its existing GitHub link.
- Social accounts: `_data/socials.yml`.
- Navigation: `_data/acad_navigation.yml`.
- Main styling: `assets/css/acad.css`.
- CV: `_pages/cv.md` links to the existing Chinese PDF. Conflicting resume data has not been merged or rewritten.

## Compatibility

Root, publications, news, projects, CV, individual project/news pages and the original PDF keep their URLs. Empty template-only pages redirect to the homepage and are excluded from the sitemap. External demo RSS imports are disabled. The former al-folio templates remain available for rollback but are not loaded by migrated pages.

## Preview and deploy

Build with the existing Docker image and `JEKYLL_ENV=production bundle exec jekyll build`. Run the existing PurgeCSS step as in CI. Serve the generated `_site` on a loopback address for preview. No deployment workflow is triggered until the reviewed change is committed and pushed to main.

Dark mode is not included in this reference-matching light layout. All reading, navigation, abstracts and older-news controls work without JavaScript; publication filtering and the mobile navigation enhancement use small local scripts.
- The homepage includes an Honors & Awards section listing the ACL 2026 Outstanding Paper Award, the CAST doctoral talent program, the Zhejiang NSF "Xinmiao" doctoral program, the national scholarship/competition honors, and the BYD Scholarship. Award and oral venue lines in publication entries are highlighted in red.
