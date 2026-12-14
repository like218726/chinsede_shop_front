export const products = [
  {
    slug: 'aqua-pro',
    format: 'Rolling console',
    sku: 'AV-101',
    category: 'Facial Machines',
    name: 'Aqua Pro Hydrofacial',
    price: 1890,
    image: '/0.webp',
    description:
      'A multi-step facial workstation with separate serum reservoirs, interchangeable handpieces and a touchscreen in one rolling unit.',
  },
  {
    slug: 'form-duo',
    format: 'Rolling console',
    sku: 'AV-102',
    category: 'Body Sculpting',
    name: 'Form Duo EMS',
    price: 3290,
    image: '/1.webp',
    description:
      'A compact body sculpting console with twin paddle applicators, flexible cables and a dedicated holder for each handpiece.',
  },
  {
    slug: 'luma-diode',
    format: 'Rolling console',
    sku: 'AV-103',
    category: 'Hair Removal',
    name: 'Luma Diode Laser',
    price: 4490,
    image: '/2.webp',
    description:
      'A floor-standing diode laser platform with a single handpiece, an angled touchscreen and an integrated docking station.',
  },
  {
    slug: 'halo-led',
    format: 'Portable arch',
    sku: 'AV-104',
    category: 'LED Therapy',
    name: 'Halo LED Canopy',
    price: 690,
    image: '/3.webp',
    description:
      'A freestanding curved LED panel with a wide opening and top-mounted controls, designed for compact treatment rooms.',
  },
  {
    slug: 'iris-scan',
    format: 'Desktop',
    sku: 'AV-105',
    category: 'Skin Analysis',
    name: 'Iris Skin Analyzer',
    price: 1590,
    image: '/4.webp',
    description:
      'An enclosed imaging station with a tablet display and a fixed chin rest for consistent client photography.',
  },
  {
    slug: 'mist-one',
    format: 'Floor stand',
    sku: 'AV-106',
    category: 'Facial Machines',
    name: 'Mist One Steamer',
    price: 290,
    image: '/5.webp',
    description:
      'A mobile steamer with a long adjustable arm and a clear water reservoir for compact treatment rooms.',
  },
  {
    slug: 'contour-rf',
    format: 'Desktop',
    sku: 'AV-107',
    category: 'Body Sculpting',
    name: 'Contour RF Studio',
    price: 980,
    image: '/6.webp',
    description:
      'A tabletop RF console with an angled control panel and five handpieces stored together in an upright rack.',
  },
  {
    slug: 'frost-duo',
    format: 'Rolling console',
    sku: 'AV-108',
    category: 'Body Sculpting',
    name: 'Frost Duo Cooling',
    price: 3890,
    image: '/7.webp',
    description:
      'A wheeled cooling console with two side docks, overhead cable guides and a central touchscreen.',
  },
  {
    slug: 'nova-ipl',
    format: 'Desktop',
    sku: 'AV-109',
    category: 'Hair Removal',
    name: 'Nova IPL Compact',
    price: 2190,
    image: '/8.webp',
    description:
      'A compact tabletop IPL platform with a separate handpiece dock and a tilting screen for shared studios.',
  },
  {
    slug: 'ray-panel',
    format: 'Floor stand',
    sku: 'AV-110',
    category: 'LED Therapy',
    name: 'Ray LED Panel',
    price: 1290,
    image: '/9.webp',
    description:
      'A wide rectangular LED array on a mobile pedestal with an adjustable angle and an open-sided design.',
  },
  {
    slug: 'cloud-bed',
    format: 'Fixed base',
    sku: 'AV-111',
    category: 'Spa Furniture',
    name: 'Cloud Electric Bed',
    price: 1490,
    image: '/10.webp',
    description:
      'An upholstered reclining bed with padded arms, an adjustable leg section and a central lift column.',
  },
  {
    slug: 'linen-cart',
    format: 'Rolling cart',
    sku: 'AV-112',
    category: 'Spa Furniture',
    name: 'Linen Studio Cart',
    price: 249,
    image: '/11.webp',
    description:
      'A slim rolling trolley with two enclosed drawers, open shelving and a raised rail to keep supplies close.',
  },
]
export type Product = (typeof products)[number]
export const categories = [...new Set(products.map((p) => p.category))]
export function collection(category: string) {
  return '/shop/' + category.toLowerCase().replaceAll(' ', '-')
}
export const services = [
  [
    'Free Shipping',
    'On all US orders',
    'Standard delivery within the contiguous United States is included. Delivery dates depend on the equipment and destination.',
  ],
  [
    '2-Year Warranty',
    'Equipment protection',
    'Coverage includes manufacturing defects for two years from delivery. Keep the serial number and proof of purchase for service.',
  ],
  [
    'Free Training',
    'With every machine',
    'Each machine includes online onboarding covering the equipment layout, accessories and care. Request a session with your model name.',
  ],
  [
    'Expert Support',
    'Available 24/7',
    'For selection or service questions, prepare the model name and a description of your needs. You can include these in your inquiry.',
  ],
  [
    'About Aurevia',
    'Our story',
    'Aurevia brings facial, body, hair removal and LED equipment together for independent studios and professional spas. Our focus is helping teams choose equipment that fits their space and services.',
  ],
] as const
export const currencies = { USD: 1, EUR: 0.92, GBP: 0.78, CAD: 1.36 }
export function useShop() {
  const panel = useState('panel', () => ''),
    cart = useState<Record<string, number>>('cart', () => ({})),
    saved = useState<string[]>('saved', () => [])
  const currency = useState<keyof typeof currencies>('currency', () => 'USD')
  function money(value: number) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency.value,
      maximumFractionDigits: 0,
    }).format(value * currencies[currency.value])
  }
  function toggle(id: string) {
    saved.value = saved.value.includes(id)
      ? saved.value.filter((x) => x !== id)
      : [...saved.value, id]
  }
  function change(id: string, delta: number) {
    const n = (cart.value[id] || 0) + delta
    if (n > 0) cart.value[id] = n
    else delete cart.value[id]
  }
  function add(id: string) {
    change(id, 1)
    panel.value = 'Shopping Bag'
  }
  const preview = useState<Product | null>('preview', () => null)
  const compare = useState<string[]>('compare', () => [])
  function compareItem(id: string) {
    if (compare.value.includes(id))
      compare.value = compare.value.filter((x) => x !== id)
    else if (compare.value.length < 3) compare.value.push(id)
    else panel.value = 'Compare equipment'
  }
  function inspect(p: Product) {
    preview.value = p
    panel.value = 'Quick view'
  }
  return {
    compareItem,
    compare,
    inspect,
    preview,
    panel,
    cart,
    saved,
    currency,
    money,
    toggle,
    change,
    add,
  }
}
