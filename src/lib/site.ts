export const site = {
  name: "Timber Valley Clearing LLC",
  shortName: "Timber Valley",
  tagline: "The difference is clear.",
  kicker: "Forestry · Land Management · Excavation",
  description:
    "Combat veteran owned land clearing in Northern Indiana. Forestry mulching, excavation, drainage, and field tile repair for homeowners, farms, and communities.",
  phone: "(260) 610-3538",
  phoneHref: "tel:+12606103538",
  email: "nbrown@timbervalleyclearing.com",
  address: {
    street: "902 N. Thompson Street",
    city: "Bourbon",
    state: "IN",
    zip: "46504",
  },
  facebook: "https://www.facebook.com/timbervalleyclearing",
  instagram: "https://www.instagram.com/timbervalleyclearing/",
  url: "https://www.timbervalleyclearing.com",
  serviceArea:
    "Based in Bourbon, Indiana. Serving Marshall County, Kosciusko County, and surrounding Northern Indiana communities.",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const services = [
  {
    slug: "forestry-mulching",
    title: "Forestry Mulching",
    summary:
      "Clear brush and small timber in place. Debris becomes organic mulch that suppresses weeds while the root base stays in the soil to limit erosion.",
    details:
      "Mulching is the cleanest way to reclaim overgrown ground. We grind surface vegetation into a usable mulch layer instead of burning piles or hauling everything off-site.",
    image: "/images/hero-deere.jpg",
  },
  {
    slug: "brush-clearing",
    title: "Brush & Overgrowth Clearing",
    summary:
      "Reclaim fence rows, field edges, lots, and neglected acres so the land is usable again.",
    details:
      "From unsightly overgrowth around a home to thick fencerows that steal tillable acres, we cut a clean line and leave the property looking managed.",
    image: "/images/winter-clearing.jpg",
  },
  {
    slug: "excavation",
    title: "Excavation",
    summary:
      "Ditch work, site prep, and earthmoving with compact and mid-size excavators built for farm and rural jobs.",
    details:
      "We excavate for drainage, culverts, and property improvements with the same care we bring to clearing — tight work, clean spoil, and a finished grade you can use.",
    image: "/images/excavator-field.jpg",
  },
  {
    slug: "drainage",
    title: "Drainage & Field Tile Repair",
    summary:
      "Open clogged drains, install and repair field tile, and get water moving off the land again.",
    details:
      "Standing water costs crops and wrecks access. We locate, expose, and repair tile, clean ditches, and restore flow for farms and county drains.",
    image: "/images/tile-drain.jpg",
  },
  {
    slug: "wet-area",
    title: "Wet Area & Steep Slope Clearing",
    summary:
      "Tracked machines and the right attachments for ground other crews will not touch.",
    details:
      "Soft ground, side hills, and tight timber are part of the job. We plan access, protect what should stay, and clear what should go.",
    image: "/images/wet-area.jpg",
  },
  {
    slug: "trails-driveways",
    title: "Trails, Driveways & Culverts",
    summary:
      "Build access through timber, install culverts, and open lanes you can actually drive.",
    details:
      "A cleared trail or a properly set culvert turns unused acres into working ground — hunting access, farm lanes, and residential driveways included.",
    image: "/images/culvert.jpg",
  },
];

export const gallery = [
  {
    src: "/images/excavator-operator.jpg",
    alt: "Operator running an excavator at sunset in an Indiana field",
    caption: "On the job at last light",
  },
  {
    src: "/images/excavator-field.jpg",
    alt: "Takeuchi excavator on a rural drainage job",
    caption: "Excavation & ditch work",
  },
  {
    src: "/images/culvert.jpg",
    alt: "Timber Valley crew member standing on a newly set culvert",
    caption: "Culvert installation",
  },
  {
    src: "/images/ditch.jpg",
    alt: "Excavator bucket cutting a drainage ditch through overgrown ground",
    caption: "Opening a drain",
  },
  {
    src: "/images/deere-333g.jpg",
    alt: "John Deere 333G compact track loader with Timber Valley Clearing branding",
    caption: "John Deere 333G",
  },
  {
    src: "/images/tile-drain.jpg",
    alt: "Field tile being installed in a Northern Indiana farm field",
    caption: "Field tile repair",
  },
  {
    src: "/images/wet-area.jpg",
    alt: "Timber Valley operator with a John Deere 333G in wet, muddy timber",
    caption: "Wet-area work",
  },
  {
    src: "/images/winter-clearing.jpg",
    alt: "John Deere forestry equipment clearing brush in light snow",
    caption: "Year-round clearing",
  },
  {
    src: "/images/hero-deere.jpg",
    alt: "John Deere 333G with FAE forestry mulcher on a trailer at dusk",
    caption: "Forestry mulching setup",
  },
];

export const audiences = [
  {
    title: "Homeowners",
    text: "Open a view, reclaim a backyard, or get a lot ready without tearing the soil apart.",
  },
  {
    title: "Farms",
    text: "Fence rows, irrigation lanes, field tile, and acres that should be producing again.",
  },
  {
    title: "Communities",
    text: "Municipal ditch and drain work for counties, towns, and public land managers.",
  },
];
