RLE WEBSITE - FIRST VERSION
===========================

HOW TO OPEN IT
Double-click index.html. It opens in your web browser. No internet or special software is needed.

WHAT EACH FILE DOES
index.html   The page structure and words (Home, About, Projects, Gallery, Contact).
style.css    The colours, sizes and layout.
script.js    The behaviour: menus, team pop-ups, gallery, project videos and the contact form.
assets/      Pictures. logo.webp is the RLE logo.

HOW TO CHANGE THE CONTENT
Open script.js in any text editor (such as VS Code). Near the top you will find four lists with comments:
  SERVICES   The four service boxes on the Home page.
  TEAM       Name, job title, biography and photo of each team member.
  PROJECTS   Title, location, start date, completion date, description and video.
  GALLERY    Category and title of each gallery picture.
  HERO       The sliding backgrounds on the Home page (picture and caption).
  SVC, PROD, PIL, SLIDES   The cards, equipment cards, three pillars and picture sliders on the Services page.
  FEATURES, FAQ   The "Why choose RLE" boxes and the questions on the Home page.
  IMG        The list of picture files in the assets folder.
To add a photo or video, put the file inside the assets folder and write its path in the list,
for example: assets/seun.jpg or assets/project1.mp4

ADMIN PANEL (add photos, videos, projects and team members without code)
The admin page is admin.html. It signs in with an email and password, then lets the admin add or delete
projects (with video, dates and location), gallery pictures and team members (with photos).
It uses Supabase (free plan is enough to start), which handles passwords, the database and the file storage.
Set-up, once:
  1. Create a free project at supabase.com.
  2. Open SQL Editor, paste all of supabase-setup.sql, and click Run.
     Keep row-level security (RLS) ON. The file turns it on and adds the rules itself.
     If the admin page says "permission denied for table", the permission lines in that file did not run: run it again.
  3. Open Authentication, then Users, and add the admin user (email and password). Then, in the Authentication
     settings, turn OFF "Allow new users to sign up", so nobody else can create an account.
  4. Open Project Settings, then API. Copy the Project URL and the "anon public" key into config.js.
     Never use the "service_role" key in config.js.
  5. Upload this whole folder to a host such as Vercel or Netlify. Open yourwebsite/admin.html.
Newsletter: the sign-up box in the footer saves emails to the "subscribers" table (visitors can only add, never read). The admin has a Subscribers tab to see the list, remove people and download a CSV. Sending the newsletter itself needs an email service (for example Brevo or Mailchimp): copy the CSV into it. Without config.js, the box opens the visitor's email app instead.
Good to know:
  - Until the admin adds something, the website shows the sample content written in script.js. After the first
    project, picture or team member is added, that list uses only what the admin added.
  - A developer can still change everything in script.js and in the files above.
  - vercel.json adds security rules for Vercel. If you use another host, add the same rules there.
  - Each item has an Edit button. Pictures and videos stay as they are unless a new file is chosen.
  - Two team members cannot share a name, and two projects cannot share a title.
  - Team: tick "Show this person first" on the CEO or main leader. Only one person can have it.
    The rest follow the Order number, and then the date they were added.
  - Do not link admin.html from the public pages.

THINGS TO REPLACE BEFORE USE
- The Terms and conditions and Privacy policy pages are drafts written in plain language. RLE (ideally with a lawyer) must read and approve them before the site goes live. They say the site uses no tracking cookies and that the contact form opens the visitor's email app. Update them if that changes.
- The pictures in assets/ come from the old rleng.net pages. Confirm they are RLE's own work and that RLE may use them.
- The portrait of Mr Seun Oluwalade is the headshot that was on the old Our Team page. Confirm it, and confirm his job title.
- Services page: the card text comes from the old site plus general product knowledge. RLE must confirm the equipment it really supplies. The inverter and battery slides say "Photo coming soon". Put a picture path in src for each slide in SLIDES (script.js) to replace them.
- The five team members called "Team member name" are placeholders.
- The three projects marked "Sample entry" are examples.
- Confirm the phone number and email address with the company.

CONTACT FORM
It checks every field, ignores hidden spam fields, blocks messages sent too quickly, and removes unsafe characters.
It then opens the visitor's email app with the message ready to send.
For messages that arrive directly and are stored, a server is needed. This is planned for a later version.

PAGES
Home, About and team, Services, Projects, Gallery, Contact, Terms and conditions, Privacy policy, Site map. The footer links to all of them. To change the site map list, edit MAP in script.js.

ANIMATIONS INCLUDED
Headings whose words rise into place, banner pictures that stay still as you scroll, and buttons with a light sweep.
Smooth fades between pages, between sections as you scroll, and from picture to picture and project to project.
Magnetic buttons, cursor spotlight, custom cursor, tilting cards, hover effects, back-to-top button, navigation bar that hides while scrolling down, scroll progress bar, and a sliding Home background.
The cursor effects only run on computers with a mouse. They switch off for people who ask their device to reduce motion.

PLANNED NEXT
Real photos and videos, and a server for the contact form.
