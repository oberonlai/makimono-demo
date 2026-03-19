export interface ProductSwatch {
  label: string;
  tone: string;
}

export interface ProductPanel {
  title: string;
  label: string;
  description: string;
  gradient: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  isNew: boolean;
  featured: boolean;
  badge: string;
  shippingNote: string;
  shortDescription: string;
  description: string;
  story: string;
  details: string[];
  materials: string[];
  panels: ProductPanel[];
  swatches: ProductSwatch[];
}

export const collectionName = 'Noren';
export const collectionTagline =
  'A shop curtain inspired storefront for goods wrapped with warmth, ritual, and precise utility.';

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Cart', href: '/cart' },
];

export const footerLinks = [
  { label: 'Journal', href: '/blog' },
  { label: 'Shipping', href: '/contact' },
  { label: 'Returns', href: '/contact' },
];

export const categories = ['Tea', 'Tableware', 'Textiles', 'Stationery'];

export const products: Product[] = [
  {
    id: 'NR-01',
    slug: 'akari-matcha-set',
    name: 'Akari Matcha Set',
    category: 'Tea',
    price: 48,
    rating: 4.9,
    reviews: 86,
    isNew: true,
    featured: true,
    badge: 'New Drop',
    shippingNote: 'Ships in 48 hours from the studio shelf.',
    shortDescription: 'Stoneware bowl, bamboo whisk, and cedar tray arranged for quiet morning preparation.',
    description:
      'A starter ritual for matcha mornings, tuned for compact kitchens and deliberate hands.',
    story:
      'Akari layers soft celadon glaze against warm cedar so the preparation ritual feels grounded rather than precious.',
    details: ['Hand-finished bowl', 'Cedar display tray', 'Whisk stand included'],
    materials: ['Stoneware', 'Cedar', 'Bamboo'],
    panels: [
      {
        title: 'Ceremony',
        label: 'Front View',
        description: 'A luminous bowl silhouette framed by cedar edges and a lacquer red seal.',
        gradient: 'linear-gradient(135deg, #efe3cf 0%, #c88b62 48%, #772f1d 100%)',
      },
      {
        title: 'Texture',
        label: 'Glaze Detail',
        description: 'Crackled celadon and warm stone speckling reveal the hand-finished surface.',
        gradient: 'linear-gradient(135deg, #c8d9cf 0%, #8aa091 45%, #324742 100%)',
      },
      {
        title: 'Shelf',
        label: 'Packaging',
        description: 'Wrapped in cream stock with a vermilion belly band and cotton tie.',
        gradient: 'linear-gradient(135deg, #f5eddc 0%, #d8b07a 38%, #605446 100%)',
      },
    ],
    swatches: [
      { label: 'Celadon', tone: '#b8d0c3' },
      { label: 'Cedar', tone: '#9e6545' },
      { label: 'Lacquer', tone: '#7b2318' },
    ],
  },
  {
    id: 'NR-02',
    slug: 'kumo-linen-runner',
    name: 'Kumo Linen Runner',
    category: 'Textiles',
    price: 34,
    rating: 4.8,
    reviews: 54,
    isNew: false,
    featured: true,
    badge: 'Best Seller',
    shippingNote: 'Folded and wrapped in washi paper for clean gifting.',
    shortDescription: 'Heavy linen table runner with brushed indigo bands and stitched corner seals.',
    description: 'A table textile that makes even weekday dinners feel gently staged.',
    story:
      'Kumo borrows the rhythm of split noren panels so a long table gets structure without turning formal.',
    details: ['Washed for a soft hand', 'Indigo edge bands', 'Machine washable'],
    materials: ['European linen', 'Cotton thread'],
    panels: [
      {
        title: 'Drape',
        label: 'Table Fall',
        description: 'Deep indigo bands taper across a warm oat field with visible stitched hems.',
        gradient: 'linear-gradient(135deg, #f0e6d1 0%, #c1b190 38%, #1f324d 100%)',
      },
      {
        title: 'Fiber',
        label: 'Weave Detail',
        description: 'The weave shows a dry slub texture that catches light like paper.',
        gradient: 'linear-gradient(135deg, #f7f1e5 0%, #d7c5a5 44%, #7d654d 100%)',
      },
      {
        title: 'Pairing',
        label: 'Styled Shelf',
        description: 'Shown layered beneath ceramics and a cast brass stem vase.',
        gradient: 'linear-gradient(135deg, #e9dcc2 0%, #8e775d 35%, #243148 100%)',
      },
    ],
    swatches: [
      { label: 'Oat', tone: '#d7c5a5' },
      { label: 'Indigo', tone: '#243148' },
      { label: 'Walnut', tone: '#725744' },
    ],
  },
  {
    id: 'NR-03',
    slug: 'sumi-ledger-notebook',
    name: 'Sumi Ledger Notebook',
    category: 'Stationery',
    price: 22,
    rating: 4.7,
    reviews: 39,
    isNew: true,
    featured: false,
    badge: 'Studio Pick',
    shippingNote: 'Packed flat with a refill card and invoice envelope.',
    shortDescription: 'Thread-bound notebook with ledger ruling, charcoal cover stock, and stitched title tab.',
    description: 'A disciplined notebook for inventory, sketches, and measured ideas.',
    story:
      'The cover is intentionally matte and shadowy so the stitched cream title tab reads like a shop label on a wrapped parcel.',
    details: ['Lay-flat thread binding', '120 fountain-pen friendly pages', 'Numbered spreads'],
    materials: ['Cotton paper', 'Dyed card stock', 'Linen thread'],
    panels: [
      {
        title: 'Cover',
        label: 'Closed Book',
        description: 'Charcoal paper, stitched tab, and cream edge painting keep the object severe and tactile.',
        gradient: 'linear-gradient(135deg, #4a443f 0%, #20242e 45%, #0d1119 100%)',
      },
      {
        title: 'Spread',
        label: 'Interior',
        description: 'Ledger rules and page numbering appear in a soft ash tone for long writing sessions.',
        gradient: 'linear-gradient(135deg, #f4ead7 0%, #d8c5a8 45%, #8a735d 100%)',
      },
      {
        title: 'Wrap',
        label: 'Gift Sleeve',
        description: 'Each notebook ships in a translucent vellum sleeve with a brick red seal.',
        gradient: 'linear-gradient(135deg, #f3eee3 0%, #d6b58a 40%, #7a3022 100%)',
      },
    ],
    swatches: [
      { label: 'Charcoal', tone: '#23252d' },
      { label: 'Ash', tone: '#b4a99b' },
      { label: 'Seal Red', tone: '#7a3022' },
    ],
  },
  {
    id: 'NR-04',
    slug: 'mizore-coupe-plates',
    name: 'Mizore Coupe Plates',
    category: 'Tableware',
    price: 62,
    rating: 4.9,
    reviews: 71,
    isNew: false,
    featured: true,
    badge: 'Limited Batch',
    shippingNote: 'Batch fired monthly in sets of two.',
    shortDescription: 'Speckled coupe plates with shallow rims designed for pastries, small dishes, and fruit.',
    description: 'Tableware that holds both dessert and negative space with equal confidence.',
    story:
      'Mizore uses a winter ash glaze with a thin iron rim so plated food reads clearly and the plate still feels alive when empty.',
    details: ['Set of two', 'Dishwasher safe', 'Slightly raised foot ring'],
    materials: ['Iron-rich stoneware', 'Ash glaze'],
    panels: [
      {
        title: 'Pair',
        label: 'Set View',
        description: 'Two shallow plates stacked with a visible dark rim and snow-speckled center.',
        gradient: 'linear-gradient(135deg, #efe3d0 0%, #d9cab7 35%, #645648 100%)',
      },
      {
        title: 'Glaze',
        label: 'Rim Detail',
        description: 'Fine iron outlining and snowy glaze breaks create a quiet contrast at the edge.',
        gradient: 'linear-gradient(135deg, #f5efdf 0%, #d8d1c6 42%, #6c5d4f 100%)',
      },
      {
        title: 'Service',
        label: 'Table Scene',
        description: 'Shown with citrus cake, brass fork, and woven placemat to emphasize scale.',
        gradient: 'linear-gradient(135deg, #f2eadb 0%, #b89b72 35%, #39412f 100%)',
      },
    ],
    swatches: [
      { label: 'Snow', tone: '#e9dfcf' },
      { label: 'Iron Rim', tone: '#544639' },
      { label: 'Moss', tone: '#556249' },
    ],
  },
  {
    id: 'NR-05',
    slug: 'asa-market-tote',
    name: 'Asa Market Tote',
    category: 'Textiles',
    price: 29,
    rating: 4.6,
    reviews: 43,
    isNew: false,
    featured: false,
    badge: 'Daily Carry',
    shippingNote: 'Ready for dispatch in 24 hours.',
    shortDescription: 'Structured canvas tote with split-panel front pocket and black cotton webbing handles.',
    description: 'A compact carryall for produce runs, notebooks, and city errands.',
    story:
      'The split front pocket nods to traditional noren panels while keeping phone, keys, and receipts easy to reach.',
    details: ['Interior bottle sleeve', 'Reinforced base', 'Fits 13-inch laptop'],
    materials: ['Waxed canvas', 'Cotton webbing', 'Brass snaps'],
    panels: [
      {
        title: 'Carry',
        label: 'Exterior',
        description: 'Sand canvas and black webbing build a utilitarian shape with a calm front split.',
        gradient: 'linear-gradient(135deg, #ede1cb 0%, #c9b28a 42%, #232831 100%)',
      },
      {
        title: 'Pocket',
        label: 'Panel Detail',
        description: 'The front sleeve opens in two weighted flaps, echoing a curtain seam.',
        gradient: 'linear-gradient(135deg, #e6d6bb 0%, #9b7d5b 40%, #40372f 100%)',
      },
      {
        title: 'Loadout',
        label: 'Interior',
        description: 'Notebook, bottle, and wallet sections keep the interior from collapsing into one pile.',
        gradient: 'linear-gradient(135deg, #f3ecdf 0%, #d0c2ad 40%, #535866 100%)',
      },
    ],
    swatches: [
      { label: 'Sand', tone: '#d1bb95' },
      { label: 'Ink', tone: '#232831' },
      { label: 'Brass', tone: '#9c7a45' },
    ],
  },
  {
    id: 'NR-06',
    slug: 'yuzu-incense-tea',
    name: 'Yuzu Incense Tea',
    category: 'Tea',
    price: 18,
    rating: 4.8,
    reviews: 58,
    isNew: true,
    featured: true,
    badge: 'Seasonal',
    shippingNote: 'Packed in resealable tins with a tasting card.',
    shortDescription: 'Citrus-forward green tea blend with toasted rice warmth and soft floral lift.',
    description: 'A bright pantry staple built for afternoon resets and gift bundles.',
    story:
      'The blend opens with citrus peel and settles into grain warmth, which makes it ideal for both hot service and chilled pitchers.',
    details: ['30 servings', 'Hot or cold brew', 'Low bitterness'],
    materials: ['Sencha', 'Toasted rice', 'Yuzu peel', 'Marigold'],
    panels: [
      {
        title: 'Tin',
        label: 'Primary Pack',
        description: 'A pale tin with vermilion label strip and black typography for shelf contrast.',
        gradient: 'linear-gradient(135deg, #f5eedf 0%, #d7c08f 38%, #7d3021 100%)',
      },
      {
        title: 'Leaf',
        label: 'Blend Detail',
        description: 'Green tea needles, citrus peel, and toasted rice create a varied dry texture.',
        gradient: 'linear-gradient(135deg, #d9ddbc 0%, #9eab63 42%, #475030 100%)',
      },
      {
        title: 'Cup',
        label: 'Brewed',
        description: 'A pale golden infusion shown beside citrus rind and folded paper packet.',
        gradient: 'linear-gradient(135deg, #fff5d9 0%, #e3c871 35%, #8d6b30 100%)',
      },
    ],
    swatches: [
      { label: 'Tea Gold', tone: '#d8c06b' },
      { label: 'Leaf', tone: '#7d8d49' },
      { label: 'Yuzu', tone: '#f1c247' },
    ],
  },
];

export const featuredProducts = products.filter((product) => product.featured);
export const newArrivals = products.filter((product) => product.isNew);

export const storeStats = [
  { value: '6', label: 'Objects designed to layer together across tea, table, and desk.' },
  { value: '4.8', label: 'Average rating from buyers who care about tactile, durable goods.' },
  { value: '48h', label: 'Typical dispatch window for stocked pieces and pantry goods.' },
];

export const categoryNotes = [
  {
    category: 'Tea',
    description: 'Quiet pantry goods and ceremony tools that make small rituals easier to keep.',
  },
  {
    category: 'Tableware',
    description: 'Stoneware and serving forms sized for everyday use, not special-occasion hiding.',
  },
  {
    category: 'Textiles',
    description: 'Curtain-inspired cloth goods with visible seams, weight, and purposeful structure.',
  },
  {
    category: 'Stationery',
    description: 'Desk tools made to feel like inventory room supplies with a softer edge.',
  },
];

export const showroomNotes = [
  'Wrapped like parcels, not luxury theater',
  'Split-panel transitions inspired by traditional noren curtains',
  'Client-side cart for theme preview and quick merchandising demos',
];

export function formatPrice(price: number): string {
  return `$${price.toFixed(0)}`;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
