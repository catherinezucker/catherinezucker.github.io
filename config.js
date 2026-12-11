/* ------------------------------------------------------------------
   SITE SETTINGS — the top menu, contact links and footer come from
   here, so a change made once shows up on every page.

   To add a page:  1) copy an existing page (e.g. cv.html) to a new
                      file and change what is inside <main>;
                   2) add a line for it to "pages" below.
------------------------------------------------------------------- */
const SITE = {
  name: "Catherine Zucker",

  // The menu, in order.
  pages: [
    { title: "About", file: "index.html" },
    { title: "Group", file: "group.html" },
  ],

  email: "catherine.zucker@cfa.harvard.edu",

  // Icon links shown under your name on the home page.
  // "icon" must be one of the names listed at the top of icons.js
  // (email, github, orcid, ads, scholar, arxiv). "label" is the text
  // shown when someone hovers over the icon.
  links: [
    { label: "ORCID",  icon: "orcid",  url: "https://orcid.org/0000-0002-2250-730X" },
    { label: "ADS",    icon: "ads",    url: "https://tinyurl.com/zuckerpublications" },
  ],
};
