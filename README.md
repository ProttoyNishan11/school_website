# Greenfield School & College Website

A responsive multi-page static website built with plain HTML, CSS and JavaScript. No framework, package installation, build step or paid hosting is required.

## Pages
- index.html: homepage, school photo carousel, news and site highlights.
- about.html: school introduction and community values.
- departments.html: Science and Arts department information.
- admissions.html: general admissions guidance and advice to confirm official requirements.
- contact.html: contact page explaining that verified school details still need to be supplied.

The older file named school website.html redirects to the homepage for bookmark compatibility. The unused legacy animation stylesheet was removed.

## Run locally
1. Clone or download this repository.
2. Open the folder in VS Code.
3. Open index.html in a browser, or use the VS Code Live Server extension.

There is no npm install or build command.

## Publish with GitHub Pages
1. Open the repository on GitHub and go to Settings, then Pages.
2. Under Build and deployment, choose Deploy from a branch.
3. Select the main branch and the root folder, then save.
4. Use the published URL shown in the Pages settings after deployment completes.

## Before official publication
The repository did not include verified school contact information, current admission dates, fees or an application endpoint. These details have not been invented. Add school-approved information to contact.html and admissions.html before public use. A working enquiry form requires a configured form provider or server-side endpoint; a static HTML form alone cannot deliver messages.

Review page text and image permissions with the school. Replace outdated photographs and announcements with current, approved material.

## Accessibility and maintenance
The site includes a skip link, semantic page regions, consistent navigation, descriptive image alternatives, visible keyboard focus, responsive layouts and reduced-motion support. The homepage carousel pauses while hovered or focused and respects the user's reduced-motion setting.
