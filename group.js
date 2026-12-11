/* ------------------------------------------------------------------
   GROUP MEMBERS — this is the only file you need to edit to update
   the "Group" section. The page rebuilds itself from this list.

   To add someone: copy one { ... } block, paste it, change the text.
   To remove someone: delete their { ... } block.
   Order does not matter: within each section the page sorts people
   alphabetically by last name.

   Fields:
     name   (required)
     role   (required)  must match one of GROUP_ROLES below
     detail (optional)  a short line shown in gray under the name, e.g. detail: "SAO Postdoctoral Fellow"
     url    (optional)  personal website; makes the name a link
     photo  (optional)  only needed if the photo is not named after the person.

   PHOTOS: put a square-ish photo of each person in img/people/, named
   after them in lower case with hyphens, ending in .jpg — for example
       img/people/matthew-ocallaghan.jpg
       img/people/theo-oneill.jpg
   The page picks it up automatically and crops it to a circle. Until a
   photo is there, a blank placeholder circle is shown.
------------------------------------------------------------------- */

// Section headings, in the order they appear on the page.
const GROUP_ROLES = ["Postdoctoral Fellows", "Graduate Students"];

const GROUP = [
  { name: "Matthew O’Callaghan", role: "Postdoctoral Fellows", url: "https://mattocallaghan.github.io/" },
  { name: "Lewis McCallum",      role: "Postdoctoral Fellows", url: "https://lewismccallum.meikleobney.net/" },
  { name: "Christina Lindberg",  role: "Postdoctoral Fellows", url: "https://christinawlindberg.github.io/" },
  { name: "Cameren Swiggum",     role: "Postdoctoral Fellows", url: "https://cswigg.github.io/cam_website/", photo: "https://www.cfa.harvard.edu/sites/default/files/2025-12/Cameren_Swiggum.jpeg" },

  { name: "Caleb Levy",          role: "Graduate Students", url: "https://cmlevy.github.io/" },
  { name: "Theo O’Neill",        role: "Graduate Students", url: "https://theo-oneill.github.io/" },
  { name: "Annie Gao",           role: "Graduate Students", url: "https://annie-bore-gao.github.io" },
];
