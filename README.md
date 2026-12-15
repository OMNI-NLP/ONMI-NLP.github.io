# Keith Dinga · personal site

The personal site of Keith Dinga, D.Eng: doctoral research on detecting AI-driven social bots, and cybersecurity work for the U.S. Department of the Navy. It is plain HTML, CSS and JavaScript, with no build step and no outside fonts, scripts or trackers.

## Files

- `index.html`: the Research page, which opens first: the praxis, current research, selected projects and the Method scroll story
- `about.html`: the About page: profile, mentoring, skills, education and certifications
- `publications.html`: the Publications page: the praxis with APA and BibTeX citations, and research in preparation
- `contact.html`: the Contact page
- `assets/style.css`: the look
- `assets/site.js`: the links, the reading progress line, the motion, the citation copy buttons and the animated crowd at the top of the Research page
- `assets/story.js`: the Method section, a scroll story of the five steps of the praxis with its Reddit results; each value carries the table or figure of the praxis that reports it
- `.nojekyll`: tells GitHub Pages to publish the files as they are

## Publish on GitHub Pages

1. Create a public repository named `<username>.github.io`, with your GitHub username in place of `<username>`.
2. Upload every file and folder here to the root of that repository (Add file → Upload files). On a Mac, `.nojekyll` is hidden in Finder: press Command-Shift-period to show it, or create it on GitHub with Add file → Create new file, name it `.nojekyll`, and commit it empty. The site also works without it.
3. In the repository, open Settings → Pages, set Source to "Deploy from a branch", choose `main` and `/ (root)`, and save.
4. After a few minutes the site is at `https://<username>.github.io`.

## Edit

- **Links:** the top of `assets/site.js` holds your LinkedIn, GitHub, email and ScholarSpace links. A button appears only once its link is filled in. Until at least one contact link is filled in, the Contact page shows a short note in place of the links.
- **CV:** upload a PDF named `cv.pdf` next to `index.html`, then set `cv: true` at the top of `assets/site.js`, and the "Curriculum vitae" buttons appear. Everything in a public repository is public, so take your phone number and any address you keep private off the CV first.
- **Text:** the wording of each page is in its own HTML file; the values drawn in the Method graphics are at the top of `assets/story.js`. The menu at the top of each page links the four pages.
