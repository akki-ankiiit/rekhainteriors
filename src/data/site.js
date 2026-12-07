// Route inventory and shared site data. Sources: research/pages.json (titles/descriptions)
// and the captured DOM (navigation, footer, contact details).

export const SITE = {
  name: 'Rekha Interiors',
  group: 'Rekha Interiors',
  founder: 'Rekha',
  phone: '+91 78218 95563',
  timezone: 'Asia/Kolkata',
  location: 'Pune, Maharashtra, India',
}

export const ROUTES = [
  {
    "path": "/",
    "namespace": "home",
    "title": "Rekha Interiors — Interior Architects & Designers in India",
    "description": "Interior architecture and design by Rekha — homes, offices and hospitality across India, built with intention and designed to endure."
  },
  {
    "path": "/about",
    "namespace": "about",
    "title": "About — Rekha Interiors",
    "description": "Interior architecture and design by Rekha — homes, offices and hospitality across India, built with intention and designed to endure."
  },
  {
    "path": "/projects",
    "namespace": "projects",
    "title": "Projects — Rekha Interiors",
    "description": "Interior architecture and design by Rekha — homes, offices and hospitality across India, built with intention and designed to endure."
  },
  {
    "path": "/contact",
    "namespace": "contact",
    "title": "Contact — Rekha Interiors",
    "description": "Interior architecture and design by Rekha — homes, offices and hospitality across India, built with intention and designed to endure."
  },
  {
    "path": "/projects/aangan-residence",
    "namespace": "project-j",
    "title": "Aangan Residence — Rekha Interiors",
    "description": "A Home Built Around the Courtyard."
  },
  {
    "path": "/projects/sukoon-residence",
    "namespace": "project-s",
    "title": "Sukoon Residence — Rekha Interiors",
    "description": "Where the Sea Meets Stillness."
  },
  {
    "path": "/projects/the-diwan",
    "namespace": "the-den",
    "title": "The Diwan — Rekha Interiors",
    "description": "A Space Where Time Becomes Irrelevant."
  },
  {
    "path": "/projects/gulmohar-residence",
    "namespace": "project-g",
    "title": "Gulmohar Residence — Rekha Interiors",
    "description": "A Home Rooted in a Delhi Garden."
  }
]

export const NAV = [
  { label: 'About us', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
]

// Footer / menu list also includes Home.
export const NAV_FULL = [{ label: 'Home', href: '/' }, ...NAV]
