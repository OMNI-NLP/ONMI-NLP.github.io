# Keith Dinga · personal site

The personal site of Keith Dinga, D.Eng: doctoral research on detecting AI-driven social bots, and cybersecurity work for the U.S. Department of the Navy. It is plain HTML, CSS and JavaScript, with no build step and no outside fonts, scripts or trackers; the one library, d3, is a file of the site.

## Files

- `index.html`: the Research page, which opens first: the praxis, the OMNI-A preprint, selected projects and the OMNI-A scroll story (Reddit and Twitter (X))
- `about.html`: the About page: profile, mentoring, skills, education and certifications
- `publications.html`: the Publications page: the praxis and the OMNI-A preprint, each with APA and BibTeX citations
- `contact.html`: the Contact page
- `assets/style.css`: the look
- `assets/site.js`: the links, the reading progress line, the motion, the citation copy buttons and the animated crowd at the top of the Research page
- `assets/story.js`: the OMNI-A scroll story: one pinned graphic that changes with the chapters on wide screens, one graphic per chapter on phones and in print; the tables of aggregate results that it draws are at the top of the file
- `assets/d3.min.js`: d3 7.9.2 (ISC license, notice at the top of the file), which `assets/story.js` uses to draw
- `.nojekyll`: tells GitHub Pages to publish the files as they are

## Publish on GitHub Pages

1. Create a public repository named `<username>.github.io`, with your GitHub username in place of `<username>`.
2. Upload every file and folder here to the root of that repository (Add file → Upload files). On a Mac, `.nojekyll` is hidden in Finder: press Command-Shift-period to show it, or create it on GitHub with Add file → Create new file, name it `.nojekyll`, and commit it empty. The site also works without it.
3. In the repository, open Settings → Pages, set Source to "Deploy from a branch", choose `main` and `/ (root)`, and save.
4. After a few minutes the site is at `https://<username>.github.io`.

## Edit

- **Email:** the address on the Contact page is written in `contact.html`.
- **Links:** the top of `assets/site.js` holds your LinkedIn, GitHub, ScholarSpace and arXiv links. Fill in `arxiv` with the address of the preprint's arXiv page, and the "Read the preprint on arXiv" buttons appear on the Research and Publications pages. A button appears only once its link is filled in. Until at least one contact link is filled in, the Contact page shows a short note in place of the links.
- **CV:** upload a PDF named `cv.pdf` next to `index.html`, then set `cv: true` at the top of `assets/site.js`, and the "Curriculum vitae" buttons appear. Everything in a public repository is public, so take your phone number and any address you keep private off the CV first.
- **Text:** the wording of each page is in its own HTML file; the values drawn in the story are in the tables at the top of `assets/story.js`, and the numbers in its sentences are written into `index.html` as well. The menu at the top of each page links the four pages.
