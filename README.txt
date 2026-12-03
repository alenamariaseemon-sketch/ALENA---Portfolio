ALENA.DEV PORTFOLIO
===================

Folder structure:
portfolio/
  index.html
  css/style.css
  js/script.js
  assets/images/
  assets/certificates/
  assets/icons/

Run:
1. Extract the portfolio folder.
2. Open portfolio/index.html in Chrome, Edge, Firefox or another modern browser.
3. No build step or server is required for the basic website.

Customize:
- Personal details: edit the hero, About, Education and Contact sections in index.html.
- Photo: add your photo to assets/images/ and replace the profile-placeholder block with:
  <img src="assets/images/profile.jpg" alt="Portrait of Alena Maria Seemon">
  Add CSS for .profile-placeholder img (width/height:100%; object-fit:cover; border-radius:inherit).
- Resume: place your PDF at assets/Alena-Resume.pdf or change the download link.
- Social links: replace github.com/your-username and linkedin.com/in/your-profile/.
- Skills: remove any tag you have not learned; update the level labels honestly.
- Achievements: replace each [placeholder] with a genuine achievement, date, category and proof link/image. Delete cards that do not apply.
- Projects: keep only projects you have actually built; replace # links with real repository and live-demo URLs.
- Certificates: add image files in assets/certificates/ and set the relevant button's data-image to e.g. assets/certificates/python-course.jpg.
- Contact form: replace your.email@example.com in index.html and js/script.js with your real email address.
  The form validates in the browser and opens the visitor's email application using mailto. It does not send messages to a server.
- Theme: edit the CSS variables at the top of css/style.css.

Note:
The Google Fonts link needs internet access; the site otherwise uses fallback fonts.
The portfolio deliberately uses placeholders for unverified achievements, certifications and project links.
