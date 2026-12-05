/**
 * Site-wide settings. Most "change a link / email / menu item" requests
 * are a one-line edit here: no page or component needs touching.
 */

export const site = {
  name: "Lake Mountain Trails Association",
  shortName: "LMTA",
  tagline: "Your Trails - Your Voice",
  description:
    "The Lake Mountain Trails Association (LMTA) is a community-driven nonprofit dedicated to developing, maintaining, and advocating for sustainable trails in the Lake Mountain area.",
  url: "https://lmtautah.org",
  location: "Eagle Mountain, Utah",
  legalLine:
    "Lake Mountain Trails Association is an independently operated, Utah incorporated 501(c)(3) headquartered in Eagle Mountain, UT.",

  // Google Group "LMTA - Info" (LMTA-20); members are managed in Google Workspace admin.
  email: "info@lmtautah.org",

  links: {
    donate: "https://givebutter.com/lake-mountain-trails-association",
    newsletter: "https://lakemountaintrailsassociation.substack.com",
    trailforks: "https://www.trailforks.com/region/eagle-mountain-13896/",
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
  /** Optional dropdown. The parent link still works on its own. */
  children?: { label: string; href: string }[];
};

/** Main menu, in order. `href` values are page slugs from src/content/pages. */
export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about/",
    children: [
      { label: "About LMTA", href: "/about/" },
      { label: "Our Vision", href: "/our-vision/" },
      { label: "The Board", href: "/the-board/" },
    ],
  },
  {
    label: "Our Trails",
    href: "/our-trails/",
    children: [
      { label: "Trails & Parking", href: "/our-trails/" },
      { label: "Eagle Mountain Bike Park", href: "/eagle-mountain-bike-park/" },
      { label: "Hickman Hill Beginner Trails", href: "/hickman-hill-beginner-trails/" },
      { label: "BLM Non-Motorized Trails", href: "/blm-non-motorized-trails/" },
    ],
  },
  {
    label: "Events",
    href: "/events/",
    children: [
      { label: "Events & Programs", href: "/events/" },
      { label: "Trail Therapy", href: "/trail-therapy/" },
      { label: "Cranksgiving", href: "/cranksgiving/" },
      { label: "The Hollow Hackathon", href: "/the-hollow-hackathon/" },
    ],
  },
  { label: "Get Involved", href: "/get-involved/" },
  { label: "Contact", href: "/contact/" },
];
