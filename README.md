# Salone Bites

**A Local Food and Restaurant Discovery Website for Sierra Leone**

DCOMP 204 Web Design, Final Project (Limkokwing University of Creative Technology, Sierra Leone)

- **Live website:** https://salonebites.netlify.app
- **Figma prototype:** https://www.figma.com/design/t22q5sZ7QYPlQ92WhmdHN1/Salone-Bites--Copy---Copy-?node-id=0-1&t=sCKCCO9S89aUixzV-1

---

## Background

Food is central to Sierra Leonean culture. Dishes like Jollof Rice, Cassava Leaf and Groundnut Stew are enjoyed every day at home, at gatherings and in restaurants across Freetown. At the same time, more people (especially students and young professionals) search online before deciding where to eat.

## The problem

- Information about local dishes and restaurants is scattered across social media pages, or is not online at all.
- Menus, prices, opening hours and locations are often missing or out of date.
- Small restaurants have little visibility online.
- Newcomers, tourists and people from the diaspora do not know which dishes to try or where to find them.

## The solution

Salone Bites is a responsive website that brings Sierra Leonean food and restaurants together in one place. Visitors can browse popular dishes, discover restaurants, search and filter food by category, cuisine type and location, and contact the team.

## Who it is for

- **Primary users:** students and young professionals (18 to 35) in and around Freetown.
- **Secondary users:** local families, tourists, diaspora Sierra Leoneans and restaurant owners.

## Pages and features

| Page | What it does |
|---|---|
| **Home** (`index.html`) | Welcome banner with an "Explore Food" button, popular dishes and featured restaurants. Each card opens a details pop-up. |
| **About** (`about.html`) | The mission of Salone Bites and why it exists. |
| **Explore** (`explore.html`) | The main feature. A live search bar, category tabs (All, Rice, Soups, Grilled) and filters by cuisine type and location. Results appear as food cards. |
| **Services** (`services.html`) | Four core services and a three-step guide: Explore, Choose, Visit. |
| **Contact** (`contact.html`) | Contact details, a validated message form that sends to the team's email, and a map. |

### JavaScript features

1. **Mobile menu:** opens and closes the navigation on phones.
2. **Scroll animation:** sections fade in as the visitor scrolls.
3. **Details pop-up:** cards on the Home page open a pop-up with more information.
4. **Live search, tabs and filters:** the Explore page updates results as the visitor types or ticks a filter, and shows a result count and a "no results" message.
5. **Form validation:** the contact form checks the name (at least 2 characters), the email format and the message (at least 10 characters), shows clear error messages, and sends the message through Formspree.

## Navigation

- **Main menu** (every page): Home, About, Explore, Services, Contact. The current page is highlighted.
- **Footer** (every page): About, Contact, Location.
- The logo takes the visitor back to the Home page.

## Built with

- HTML5
- CSS3 (Flexbox, Grid, CSS variables, media queries)
- JavaScript (vanilla, no libraries)
- Figma (wireframes and prototype)
- Formspree (contact form delivery)
- GitHub (version control) and Netlify (hosting)

## Project structure

```
salone-bites/
├── index.html
├── about.html
├── explore.html
├── services.html
├── contact.html
├── css/
│   ├── index.css
│   ├── about.css
│   ├── explore.css
│   ├── services.css
│   └── contact.css
├── js/
│   ├── main.js        (menu and scroll animation, all pages)
│   ├── home.js        (details pop-up)
│   ├── explore.js     (search, tabs and filters)
│   └── contact.js     (form validation and sending)
└── images/
```

Each page has its own CSS file with the same name as the page.

## Getting started

1. Clone the repository:
   ```
   git clone https://github.com/regiwebdev/salone-bites-project.git
   ```
2. Open the folder in VS Code.
3. Open `index.html` in a browser (or use the Live Server extension).

No installation or build step is needed.

## Design

- **Colours:** blue `#2a4a9a`, beige `#e8dfcc`, orange `#e8892b`.
- **Font:** Segoe UI, with system fonts as a fallback.
- **Layout:** one column on phones (up to 640px), two columns on tablets (up to 900px) and three on desktop.
- The design follows the group's Figma wireframes, with colour, photos, shadows and hover effects added.

## Accessibility

- Text descriptions (alt text) on images.
- Labels on every form field, with error messages announced to screen readers.
- A visible keyboard focus outline and `aria-current` on the active menu link.
- Animations are turned off for visitors who prefer reduced motion.

## Known limitations

- Restaurant and dish information is sample content, not a live database.
- Some dishes on the Explore page use grey placeholders until photos are added.
- The map on the Contact page shows Freetown in general, not exact restaurant locations.

## Future improvements

- Real restaurant pages with full menus, prices and opening hours.
- Photos for every dish and restaurant.
- Restaurant owners adding their own listings.
- A "near me" search using the visitor's location.

## Team

- Reginald Obededom Alex Michael Johnson
- Sidi Mohamed Saccoh
- Emmanuel Meemore Jones
- Alhaji Dauda Kamara
- Nathaniel Ernest Awoonor Renner

**Lecturer:** Amadu Kamara

## Credits

Design and development by the Salone Bites group, DCOMP 204 Web Design, September 2026 semester.
