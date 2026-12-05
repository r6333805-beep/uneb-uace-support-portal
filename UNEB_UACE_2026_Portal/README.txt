UNEB UACE 2026 CANDIDATE SUPPORT PORTAL
========================================

PROJECT FILES
- index.html       Home page
- timetable.html   Sample examination timetable
- helpdesk.html    Candidate and parent enquiry form
- malpractice.html Guidance on reporting suspected malpractice
- styles.css      Shared styling for all pages
- script.js       Basic client-side form validation and confirmation

HOW TO OPEN THE WEBSITE
1. Extract the ZIP folder.
2. Open the extracted folder.
3. Double-click index.html. It should open in a web browser.
4. Use the navigation links to visit the other pages.
5. Test the Help Desk form with all required fields completed.

IMPORTANT TIMETABLE NOTE
The eight timetable entries are sample data for demonstrating an HTML table.
They are not an official UNEB timetable. Replace them with verified information
if an official timetable is supplied by UNEB.

UACE INDEX NUMBER PATTERN
The prototype uses UACE/2026/ followed by exactly five digits.
Example: UACE/2026/12345. The HTML pattern is:
UACE/2026/[0-9]{5}
This is a format defined for this assignment, not a claim about the official
format used by UNEB.

FORM LIMITATION
The Help Desk form validates entries and displays a confirmation in the browser.
It does not transmit enquiries to UNEB because a real submission service needs
a server-side form handler or approved form service.

DEPLOYMENT SUGGESTION: GITHUB PAGES
1. Create or sign in to a GitHub account.
2. Create a public repository, for example uneb-uace-support-portal.
3. Upload all project files into the repository's main/root folder.
4. Open repository Settings, then Pages.
5. Under Build and deployment, select Deploy from a branch.
6. Select the main branch and /(root), then save.
7. Wait for GitHub Pages to publish the site and open the URL it provides.
8. Test all four pages and the external UNEB link.
9. Capture screenshots of account/repository creation, file upload, Pages
   configuration, successful deployment and the live website.

WHY GITHUB PAGES? (UNDER 150 WORDS)
I would choose GitHub Pages because it can host a simple HTML and CSS website
without paying for basic static hosting. It supports version control, so changes
to the portal can be tracked and earlier versions can be restored. It also
provides a public link that candidates and parents can open using a browser.
The portal is made mainly of HTML, CSS and JavaScript, which are suitable for
static hosting. If UNEB later needs a form that stores enquiries, user accounts
or a database, the portal would need a secure back-end service in addition to
static hosting.

TWO ITEMS FOR A SERVICE LEVEL AGREEMENT (SLA)
1. Availability: the hosting provider should target at least 99.9% monthly
   website uptime, excluding agreed maintenance.
2. Support and incident response: critical outages should be acknowledged
   within 30 minutes and progress updates provided until service is restored.
