export interface MenuItem {
  name: string;
  price: string;
  description: string;
  tags?: string[];
}

export interface MenuSection {
  title: string;
  note: string;
  items: MenuItem[];
}

export interface GalleryFrame {
  title: string;
  caption: string;
  style: string;
}

export interface GalleryStory {
  slug: string;
  title: string;
  summary: string;
  note: string;
  palette: string;
  coverStyle: string;
  heroStyle: string;
  frames: GalleryFrame[];
}

export const siteName = 'Engawa';
export const siteTagline =
  'A warm veranda-inspired restaurant theme with cedar tones, soft daylight, and clear reservation flow.';

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'About', href: '/about' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Reservations', href: '/reservations' },
  { label: 'Contact', href: '/contact' },
];

export const footerLinks = [
  { label: 'Seasonal Menu', href: '/menu' },
  { label: 'Private Dining', href: '/contact' },
  { label: 'Reservations', href: '/reservations' },
];

export const heroStats = [
  { value: '42', label: 'Seats arranged across veranda counter, dining room, and quiet back table.' },
  { value: '11pm', label: 'Kitchen closes late enough for post-work sake and shared plates.' },
  { value: '3', label: 'Distinct zones for lunch light, evening service, and private gatherings.' },
];

export const serviceMoments = [
  {
    id: '01',
    title: 'Lunch Light',
    body: 'Rice bowls, grilled fish, and tea service presented with enough breathing room for quick midday visits.',
  },
  {
    id: '02',
    title: 'Evening Boards',
    body: 'Small plates, skewers, and warm lacquer tones make the room feel closer to an izakaya than a cafe chain.',
  },
  {
    id: '03',
    title: 'Slow Dessert',
    body: 'Soft sweets, hojicha, and low-glow photography blocks extend the route after the meal is already decided.',
  },
];

export const principles = [
  {
    term: 'Veranda Warmth',
    body: 'Wood, paper, and dusk tones make the interface feel naturally lit instead of theatrically styled.',
  },
  {
    term: 'Board-Led Menu',
    body: 'Categories read like handwritten izakaya boards: direct, useful, and visually rhythmic.',
  },
  {
    term: 'Quiet Conversion',
    body: 'Reservation and contact calls stay visible without overpowering the food photography or chef story.',
  },
];

export const menuSections: MenuSection[] = [
  {
    title: 'Small Plates',
    note: 'Built for sharing across the counter before the mains arrive.',
    items: [
      {
        name: 'Miso Butter Eggplant',
        price: '$12',
        description: 'Charred eggplant with sesame, sweet miso glaze, and crisp shallot.',
        tags: ['Vegetarian', 'Best Seller'],
      },
      {
        name: 'Shiso Karaage',
        price: '$14',
        description: 'Boneless fried chicken with green shiso salt and citrus mayo.',
        tags: ['Signature'],
      },
      {
        name: 'Pickled Tomato Tofu',
        price: '$11',
        description: 'Silken tofu, lightly pickled tomatoes, ginger oil, and torn herbs.',
        tags: ['Cold Plate'],
      },
    ],
  },
  {
    title: 'Boards & Grill',
    note: 'The pages should make grilled items feel both practical and cinematic.',
    items: [
      {
        name: 'Binchotan Salmon Set',
        price: '$24',
        description: 'Cedar-char salmon, pickles, rice, seasonal greens, and broth.',
        tags: ['Lunch'],
      },
      {
        name: 'Soy Butter Skirt Steak',
        price: '$29',
        description: 'Sliced steak with blistered shishito peppers and mountain pepper glaze.',
        tags: ['Evening'],
      },
      {
        name: 'Mushroom Claypot Rice',
        price: '$22',
        description: 'Mixed mushrooms, scorched rice crust, mitsuba, and roasted tea butter.',
        tags: ['House Favorite'],
      },
    ],
  },
  {
    title: 'Tea & Dessert',
    note: 'A calm closing section keeps the route from ending like a utility page.',
    items: [
      {
        name: 'Hojicha Basque Cheesecake',
        price: '$9',
        description: 'Burnt-edge cheesecake with roasted tea caramel and black sugar crumb.',
      },
      {
        name: 'Yuzu Kanten',
        price: '$8',
        description: 'Citrus jelly, pear, and chilled mint syrup served in clear glass.',
      },
      {
        name: 'Veranda Tea Flight',
        price: '$13',
        description: 'Three short pours of sencha, hojicha, and seasonal infused tea.',
      },
    ],
  },
];

export const hours = [
  { label: 'Mon - Thu', value: '11:30 - 15:00 / 17:00 - 22:00' },
  { label: 'Fri - Sat', value: '11:30 - 15:00 / 17:00 - 23:00' },
  { label: 'Sunday', value: '11:00 - 16:00 / 17:00 - 21:00' },
];

export const locationNotes = [
  '2F, 18 Songshan Road, Taipei',
  'Five minutes from the river walk',
  'Counter seats, veranda tables, and one private room for 8',
];

export const reservationNotes = [
  'Walk-ins are welcome for lunch, but dinner reservations hold the veranda seats first.',
  'Private dining requests open for groups of 6-8 with a fixed seasonal menu.',
  'Replace the demo form with OpenTable, Tock, Resy, or a custom booking endpoint.',
];

export const contactLanes = [
  {
    title: 'Reservations',
    body: 'Questions about seating, cancellations, or special occasion notes before booking.',
  },
  {
    title: 'Private Dining',
    body: 'Chef counter buyouts, small team dinners, and tasting-menu requests for groups.',
  },
  {
    title: 'Press & Partnerships',
    body: 'Media visits, collaboration inquiries, and seasonal product or tea features.',
  },
];

export const galleryStories: GalleryStory[] = [
  {
    slug: 'veranda-light',
    title: 'Veranda Light',
    summary: 'Late-morning sunlight across cedar tables, ceramic tea cups, and the entry curtain.',
    note: 'This set is the daytime mood: pale wood, steam haze, and room to see the grain.',
    palette: 'Cedar / Paper / Tea',
    coverStyle: 'linear-gradient(135deg, #f1e7d4 0%, #d2b48b 38%, #87684a 100%)',
    heroStyle: 'linear-gradient(135deg, #f7efde 0%, #dec59c 34%, #9f7751 100%)',
    frames: [
      {
        title: 'Counter Pour',
        caption: 'Tea poured into stoneware cups beside folded linen napkins and morning menus.',
        style: 'linear-gradient(135deg, #f7efde 0%, #dfc9a3 40%, #8e6947 100%)',
      },
      {
        title: 'Curtain Entry',
        caption: 'The split front curtain opens into a narrow, softly lit dining room.',
        style: 'linear-gradient(135deg, #efe4d2 0%, #b79065 42%, #6f4d36 100%)',
      },
      {
        title: 'Window Seat',
        caption: 'A two-top near the veranda rail with shadows from slatted afternoon light.',
        style: 'linear-gradient(135deg, #f2eadc 0%, #cbb18f 39%, #7d6044 100%)',
      },
    ],
  },
  {
    slug: 'evening-charcoal',
    title: 'Evening Charcoal',
    summary: 'Low evening light, glowing grill smoke, lacquer trays, and sake pours after dusk.',
    note: 'This story pushes the warmer end of the palette so dinner service feels intimate without going nightclub-dark.',
    palette: 'Smoke / Lacquer / Ember',
    coverStyle: 'linear-gradient(135deg, #352f2b 0%, #7b4c30 42%, #d18d5f 100%)',
    heroStyle: 'linear-gradient(135deg, #221d1a 0%, #70452c 38%, #dd9e68 100%)',
    frames: [
      {
        title: 'Grill Pass',
        caption: 'Skewers and glazed vegetables move from the pass onto black ceramic boards.',
        style: 'linear-gradient(135deg, #2a241f 0%, #6e432c 45%, #d39160 100%)',
      },
      {
        title: 'Sake Shelf',
        caption: 'Backlit bottles and handwritten cards create a practical but atmospheric wall.',
        style: 'linear-gradient(135deg, #342b25 0%, #8e6040 46%, #e2b98a 100%)',
      },
      {
        title: 'Night Table',
        caption: 'A four-top dressed with lacquer trays, ash ceramics, and candle-level light.',
        style: 'linear-gradient(135deg, #2f2925 0%, #5d4334 40%, #ad8562 100%)',
      },
    ],
  },
  {
    slug: 'sweet-finish',
    title: 'Sweet Finish',
    summary: 'Dessert plates, tea steam, and softer pacing for the last third of service.',
    note: 'The dessert story keeps the route from peaking too early and gives the gallery page a quieter finish.',
    palette: 'Cream / Citrus / Walnut',
    coverStyle: 'linear-gradient(135deg, #f8f1e7 0%, #e2c298 40%, #9a6f4a 100%)',
    heroStyle: 'linear-gradient(135deg, #fbf4ea 0%, #edd1aa 38%, #aa7750 100%)',
    frames: [
      {
        title: 'Cheesecake Cut',
        caption: 'Basque cheesecake plated with tea caramel and a shard of black sugar.',
        style: 'linear-gradient(135deg, #fbf3e8 0%, #eccb9f 42%, #9f744d 100%)',
      },
      {
        title: 'Tea Rest',
        caption: 'A pause between services: folded towel, warm cup, and a half-cleared table.',
        style: 'linear-gradient(135deg, #f7ecdf 0%, #d7ba96 40%, #8b6848 100%)',
      },
      {
        title: 'Closing Tray',
        caption: 'Dessert and tea flight served together on a low walnut tray.',
        style: 'linear-gradient(135deg, #f5ede1 0%, #cead83 40%, #79583f 100%)',
      },
    ],
  },
];
