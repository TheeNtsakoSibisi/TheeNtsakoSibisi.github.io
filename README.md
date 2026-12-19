# Ntsako Sibisi: personal site

Preview the site at http://localhost:8095, drafts included:

    npm install
    npm run dev

## Publish an article

1. Create the file: `npm run new -- "Article title" 2027-01-26`
2. Write in the new file under `src/articles/`.
3. When it is ready, change `draft: true` to `draft: false`.
4. Commit and push to `main`. GitHub rebuilds the site.

Each article gets its own cover automatically, including the preview image for LinkedIn. To change the projects on the home page, edit `src/_data/work.js`.

## Add a paper

1. Upload the paper to Zenodo with your ORCID iD and copy its DOI.
2. Put the PDF in `src/assets/` and create a file in `src/publications/`:

        ---
        title: "Paper title"
        description: "One-sentence summary."
        date: 2027-04-20
        doi: "10.5281/zenodo.0000000"
        pdf: "/assets/paper-file.pdf"
        ---
        ## Abstract

        The abstract goes here.

3. Add the work to ORCID using the DOI.

## Hosting

The site is at https://theentsakosibisi.github.io. Every push to `main` rebuilds it through GitHub Actions.

This repository is public, so commit an article only when you are happy for people to read it. Drafts are left off the site, but a committed draft can still be read here.
