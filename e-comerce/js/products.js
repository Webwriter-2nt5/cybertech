// ===================================
// CYBERTECH - Product Database
// Demo data for hardware store
// ===================================

const PRODUCTS = [
  // === GRAPHICS CARDS ===
  {
    id: 'gpu-001',
    name: 'NVIDIA RTX 4090 Ti Founders Edition',
    category: 'Graphics Cards',
    brand: 'NVIDIA',
    price: 1899.99,
    originalPrice: 2199.99,
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800&q=90',
    rating: 4.9,
    reviews: 1247,
    badge: 'hot',
    inStock: true,
    specs: {
      memory: '24GB GDDR6X',
      coreClock: '2.52 GHz',
      tdp: '450W',
      outputs: '3x DP, HDMI 2.1'
    },
    tags: ['Ray Tracing', 'DLSS 3.0', '4K Gaming'],
    description: 'Ultimate gaming performance with cutting-edge ray tracing and AI capabilities.',
    performance: 'extreme',
    featured: true
  },
  {
    id: 'gpu-002',
    name: 'AMD Radeon RX 7900 XTX Gaming OC',
    category: 'Graphics Cards',
    brand: 'AMD',
    price: 999.99,
    originalPrice: 1099.99,
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=800&q=90',
    rating: 4.7,
    reviews: 892,
    badge: 'sale',
    inStock: true,
    specs: {
      memory: '24GB GDDR6',
      coreClock: '2.5 GHz',
      tdp: '355W',
      outputs: '2x DP, 2x HDMI'
    },
    tags: ['FSR 3.0', '4K Ready', 'High Bandwidth'],
    description: 'Exceptional 4K gaming with AMD\'s latest RDNA 3 architecture.',
    performance: 'extreme',
    featured: true
  },
  {
    id: 'gpu-003',
    name: 'NVIDIA GeForce RTX 4070 Super',
    category: 'Graphics Cards',
    brand: 'NVIDIA',
    price: 649.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800&q=90',
    rating: 4.8,
    reviews: 1534,
    badge: 'new',
    inStock: true,
    specs: {
      memory: '12GB GDDR6X',
      coreClock: '2.48 GHz',
      tdp: '220W',
      outputs: '3x DP, HDMI 2.1'
    },
    tags: ['DLSS 3.0', '1440p', 'Efficient'],
    description: 'Perfect balance of performance and efficiency for high-refresh gaming.',
    performance: 'high',
    featured: false
  },
  {
    id: 'gpu-004',
    name: 'AMD Radeon RX 7800 XT',
    category: 'Graphics Cards',
    brand: 'AMD',
    price: 549.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=800&q=90',
    rating: 4.6,
    reviews: 743,
    badge: null,
    inStock: true,
    specs: {
      memory: '16GB GDDR6',
      coreClock: '2.43 GHz',
      tdp: '263W',
      outputs: '2x DP, 2x HDMI'
    },
    tags: ['1440p Gaming', 'FSR', 'Value'],
    description: 'Excellent 1440p performance with ample VRAM for modern games.',
    performance: 'high',
    featured: false
  },

  // === PROCESSORS ===
  {
    id: 'cpu-001',
    name: 'Intel Core i9-14900KS',
    category: 'Processors',
    brand: 'Intel',
    price: 699.99,
    originalPrice: 749.99,
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800&q=90',
    rating: 4.8,
    reviews: 621,
    badge: 'hot',
    inStock: true,
    specs: {
      cores: '24 (8P+16E)',
      threads: '32',
      baseClock: '3.2 GHz',
      boostClock: '6.2 GHz'
    },
    tags: ['Overclockable', 'LGA1700', 'Hybrid'],
    description: 'Intel\'s fastest desktop processor with extreme overclocking potential.',
    performance: 'extreme',
    featured: true
  },
  {
    id: 'cpu-002',
    name: 'AMD Ryzen 9 7950X3D',
    category: 'Processors',
    brand: 'AMD',
    price: 599.99,
    originalPrice: 699.99,
    image: 'https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=800&q=90',
    rating: 4.9,
    reviews: 1089,
    badge: 'sale',
    inStock: true,
    specs: {
      cores: '16',
      threads: '32',
      baseClock: '4.2 GHz',
      boostClock: '5.7 GHz'
    },
    tags: ['3D V-Cache', 'AM5', 'Gaming'],
    description: 'Ultimate gaming CPU with massive 3D V-Cache technology.',
    performance: 'extreme',
    featured: true
  },
  {
    id: 'cpu-003',
    name: 'Intel Core i7-14700K',
    category: 'Processors',
    brand: 'Intel',
    price: 419.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800&q=90',
    rating: 4.7,
    reviews: 934,
    badge: 'new',
    inStock: true,
    specs: {
      cores: '20 (8P+12E)',
      threads: '28',
      baseClock: '3.4 GHz',
      boostClock: '5.6 GHz'
    },
    tags: ['Unlocked', 'LGA1700', 'Multitasking'],
    description: 'High-performance hybrid architecture for gaming and productivity.',
    performance: 'high',
    featured: false
  },
  {
    id: 'cpu-004',
    name: 'AMD Ryzen 7 7800X3D',
    category: 'Processors',
    brand: 'AMD',
    price: 449.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800&q=90',
    rating: 4.9,
    reviews: 1821,
    badge: null,
    inStock: true,
    specs: {
      cores: '8',
      threads: '16',
      baseClock: '4.2 GHz',
      boostClock: '5.0 GHz'
    },
    tags: ['3D V-Cache', 'Gaming', 'Efficient'],
    description: 'Best gaming CPU with incredible cache and efficiency.',
    performance: 'high',
    featured: true
  },

  // === MONITORS ===
  {
    id: 'mon-001',
    name: 'ASUS ROG Swift PG32UCDM 32" 4K OLED',
    category: 'Monitors',
    brand: 'ASUS',
    price: 1299.99,
    originalPrice: 1499.99,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=90',
    rating: 4.9,
    reviews: 456,
    badge: 'hot',
    inStock: true,
    specs: {
      size: '32"',
      resolution: '3840x2160',
      refreshRate: '240Hz',
      panel: 'QD-OLED'
    },
    tags: ['HDR', 'G-Sync', 'OLED'],
    description: 'Stunning OLED display with blazing-fast refresh rate.',
    performance: 'extreme',
    featured: true
  },
  {
    id: 'mon-002',
    name: 'Samsung Odyssey Neo G9 49" Ultrawide',
    category: 'Monitors',
    brand: 'Samsung',
    price: 1899.99,
    originalPrice: 2199.99,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&q=90',
    rating: 4.7,
    reviews: 289,
    badge: 'sale',
    inStock: true,
    specs: {
      size: '49"',
      resolution: '5120x1440',
      refreshRate: '240Hz',
      panel: 'Mini-LED'
    },
    tags: ['Ultrawide', '1000R', 'Mini-LED'],
    description: 'Immersive curved ultrawide with quantum mini-LED technology.',
    performance: 'extreme',
    featured: true
  },
  {
    id: 'mon-003',
    name: 'LG UltraGear 27" 1440p 165Hz',
    category: 'Monitors',
    brand: 'LG',
    price: 349.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=800&q=90',
    rating: 4.6,
    reviews: 1243,
    badge: null,
    inStock: true,
    specs: {
      size: '27"',
      resolution: '2560x1440',
      refreshRate: '165Hz',
      panel: 'IPS'
    },
    tags: ['1ms', 'HDR10', 'FreeSync'],
    description: 'Premium IPS gaming monitor with vibrant colors and fast response.',
    performance: 'high',
    featured: false
  },

  // === KEYBOARDS ===
  {
    id: 'kb-001',
    name: 'Razer BlackWidow V4 Pro Mechanical',
    category: 'Keyboards',
    brand: 'Razer',
    price: 229.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=90',
    rating: 4.7,
    reviews: 892,
    badge: 'new',
    inStock: true,
    specs: {
      switches: 'Green Mechanical',
      backlight: 'RGB Chroma',
      connectivity: 'Wireless + USB',
      battery: '200 hours'
    },
    tags: ['RGB', 'Wireless', 'Programmable'],
    description: 'Premium mechanical gaming keyboard with ultimate customization.',
    performance: 'extreme',
    featured: false
  },
  {
    id: 'kb-002',
    name: 'Corsair K70 RGB PRO',
    category: 'Keyboards',
    brand: 'Corsair',
    price: 179.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=90',
    rating: 4.8,
    reviews: 1534,
    badge: 'sale',
    inStock: true,
    specs: {
      switches: 'Cherry MX',
      backlight: 'Per-key RGB',
      connectivity: 'USB',
      feature: 'Media Keys'
    },
    tags: ['Cherry MX', 'Aluminum', 'Durable'],
    description: 'Tournament-grade mechanical keyboard with Cherry MX switches.',
    performance: 'high',
    featured: false
  },
  {
    id: 'kb-003',
    name: 'Logitech G915 TKL Wireless',
    category: 'Keyboards',
    brand: 'Logitech',
    price: 199.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1560762484-813fc97650a0?w=800&q=90',
    rating: 4.6,
    reviews: 678,
    badge: null,
    inStock: true,
    specs: {
      switches: 'GL Low-Profile',
      backlight: 'LIGHTSYNC RGB',
      connectivity: 'Wireless',
      battery: '40 hours'
    },
    tags: ['Low-Profile', 'Wireless', 'Compact'],
    description: 'Sleek wireless mechanical keyboard with low-profile design.',
    performance: 'high',
    featured: false
  },

  // === MICE ===
  {
    id: 'mouse-001',
    name: 'Logitech G Pro X Superlight 2',
    category: 'Mice',
    brand: 'Logitech',
    price: 159.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=800&q=90',
    rating: 4.9,
    reviews: 2134,
    badge: 'hot',
    inStock: true,
    specs: {
      sensor: 'HERO 2',
      dpi: '32,000',
      weight: '60g',
      battery: '95 hours'
    },
    tags: ['Wireless', 'Lightweight', 'Pro'],
    description: 'Ultra-lightweight wireless gaming mouse trusted by pros.',
    performance: 'extreme',
    featured: true
  },
  {
    id: 'mouse-002',
    name: 'Razer DeathAdder V3 Pro',
    category: 'Mice',
    brand: 'Razer',
    price: 149.99,
    originalPrice: 169.99,
    image: 'https://images.unsplash.com/photo-1629429464245-4871d603a116?w=800&q=90',
    rating: 4.8,
    reviews: 1876,
    badge: 'sale',
    inStock: true,
    specs: {
      sensor: 'Focus Pro 30K',
      dpi: '30,000',
      weight: '63g',
      battery: '90 hours'
    },
    tags: ['Ergonomic', 'Wireless', 'Precise'],
    description: 'Iconic ergonomic gaming mouse with cutting-edge sensor.',
    performance: 'extreme',
    featured: true
  },

  // === RAM ===
  {
    id: 'ram-001',
    name: 'Corsair Dominator Platinum RGB 32GB DDR5',
    category: 'Memory',
    brand: 'Corsair',
    price: 199.99,
    originalPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?w=800&q=90',
    rating: 4.8,
    reviews: 567,
    badge: 'sale',
    inStock: true,
    specs: {
      capacity: '32GB (2x16GB)',
      speed: '6400MHz',
      latency: 'CL32',
      type: 'DDR5'
    },
    tags: ['RGB', 'Overclocked', 'Premium'],
    description: 'High-performance DDR5 memory with stunning RGB lighting.',
    performance: 'extreme',
    featured: false
  },
  {
    id: 'ram-002',
    name: 'G.Skill Trident Z5 RGB 32GB DDR5',
    category: 'Memory',
    brand: 'G.Skill',
    price: 179.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?w=800&q=90',
    rating: 4.7,
    reviews: 823,
    badge: null,
    inStock: true,
    specs: {
      capacity: '32GB (2x16GB)',
      speed: '6000MHz',
      latency: 'CL30',
      type: 'DDR5'
    },
    tags: ['RGB', 'Performance', 'Reliable'],
    description: 'Premium DDR5 kit optimized for latest Intel and AMD platforms.',
    performance: 'high',
    featured: false
  },

  // === STORAGE ===
  {
    id: 'ssd-001',
    name: 'Samsung 990 PRO 2TB NVMe SSD',
    category: 'Storage',
    brand: 'Samsung',
    price: 179.99,
    originalPrice: 219.99,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&q=90',
    rating: 4.9,
    reviews: 1456,
    badge: 'hot',
    inStock: true,
    specs: {
      capacity: '2TB',
      interface: 'PCIe 4.0 x4',
      read: '7,450 MB/s',
      write: '6,900 MB/s'
    },
    tags: ['NVMe', 'Fast', 'Reliable'],
    description: 'Blazing-fast PCIe 4.0 SSD with impressive endurance.',
    performance: 'extreme',
    featured: true
  },
  {
    id: 'ssd-002',
    name: 'WD Black SN850X 1TB NVMe',
    category: 'Storage',
    brand: 'Western Digital',
    price: 109.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=800&q=90',
    rating: 4.7,
    reviews: 934,
    badge: null,
    inStock: true,
    specs: {
      capacity: '1TB',
      interface: 'PCIe 4.0 x4',
      read: '7,300 MB/s',
      write: '6,300 MB/s'
    },
    tags: ['Gaming', 'NVMe', 'Performance'],
    description: 'Top-tier gaming SSD with exceptional speeds.',
    performance: 'extreme',
    featured: false
  },

  // === COOLING ===
  {
    id: 'cool-001',
    name: 'NZXT Kraken Elite 360 RGB AIO',
    category: 'Cooling',
    brand: 'NZXT',
    price: 289.99,
    originalPrice: 329.99,
    image: 'https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?w=800&q=90',
    rating: 4.8,
    reviews: 712,
    badge: 'new',
    inStock: true,
    specs: {
      size: '360mm',
      fans: '3x 120mm RGB',
      display: '2.36" LCD',
      compatibility: 'Universal'
    },
    tags: ['AIO', 'RGB', 'LCD Display'],
    description: 'Premium AIO cooler with customizable LCD display.',
    performance: 'extreme',
    featured: true
  },
  {
    id: 'cool-002',
    name: 'Corsair iCUE H150i Elite LCD',
    category: 'Cooling',
    brand: 'Corsair',
    price: 269.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?w=800&q=90',
    rating: 4.7,
    reviews: 589,
    badge: null,
    inStock: true,
    specs: {
      size: '360mm',
      fans: '3x 120mm RGB',
      display: 'IPS LCD',
      compatibility: 'Universal'
    },
    tags: ['AIO', 'LCD', 'iCUE'],
    description: 'High-performance liquid cooler with vibrant LCD screen.',
    performance: 'extreme',
    featured: false
  },

  // === CASES ===
  {
    id: 'case-001',
    name: 'Lian Li O11 Dynamic EVO XL',
    category: 'Cases',
    brand: 'Lian Li',
    price: 219.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1587202372616-b43abea06c2a?w=800&q=90',
    rating: 4.9,
    reviews: 1234,
    badge: 'hot',
    inStock: true,
    specs: {
      type: 'Mid Tower',
      material: 'Aluminum + Glass',
      fans: '10x 120mm Support',
      radiator: 'Up to 420mm'
    },
    tags: ['Premium', 'Tempered Glass', 'Modular'],
    description: 'Iconic dual-chamber case with exceptional build quality.',
    performance: 'extreme',
    featured: true
  },
  {
    id: 'case-002',
    name: 'Corsair 5000D Airflow',
    category: 'Cases',
    brand: 'Corsair',
    price: 159.99,
    originalPrice: 179.99,
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=90',
    rating: 4.8,
    reviews: 876,
    badge: 'sale',
    inStock: true,
    specs: {
      type: 'Mid Tower',
      material: 'Steel + Glass',
      fans: '3x 120mm Included',
      radiator: 'Up to 360mm'
    },
    tags: ['Airflow', 'Spacious', 'Cable Management'],
    description: 'Versatile mid-tower with excellent cooling and cable management.',
    performance: 'high',
    featured: false
  },

  // === PERIPHERALS ===
  {
    id: 'headset-001',
    name: 'SteelSeries Arctis Nova Pro Wireless',
    category: 'Audio',
    brand: 'SteelSeries',
    price: 349.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=800&q=90',
    rating: 4.8,
    reviews: 623,
    badge: 'new',
    inStock: true,
    specs: {
      driver: '40mm Neodymium',
      connectivity: 'Dual Wireless',
      battery: '44 hours',
      features: 'Active Noise Canceling'
    },
    tags: ['Wireless', 'Premium', 'ANC'],
    description: 'Flagship wireless gaming headset with dual battery system.',
    performance: 'extreme',
    featured: false
  },
  {
    id: 'headset-002',
    name: 'HyperX Cloud III Wireless',
    category: 'Audio',
    brand: 'HyperX',
    price: 169.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&q=90',
    rating: 4.7,
    reviews: 1092,
    badge: 'sale',
    inStock: true,
    specs: {
      driver: '53mm',
      connectivity: 'Wireless 2.4GHz',
      battery: '120 hours',
      features: 'DTS:X Spatial Audio'
    },
    tags: ['Wireless', 'Comfort', 'Long Battery'],
    description: 'Comfortable wireless headset with incredible battery life.',
    performance: 'high',
    featured: false
  }
];

// Categories with metadata
const CATEGORIES = [
  {
    id: 'graphics-cards',
    name: 'Graphics Cards',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
    count: 4
  },
  {
    id: 'processors',
    name: 'Processors',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>`,
    count: 4
  },
  {
    id: 'monitors',
    name: 'Monitors',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
    count: 3
  },
  {
    id: 'keyboards',
    name: 'Keyboards',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect><line x1="6" y1="8" x2="6" y2="8"></line><line x1="10" y1="8" x2="10" y2="8"></line><line x1="14" y1="8" x2="14" y2="8"></line><line x1="18" y1="8" x2="18" y2="8"></line><line x1="6" y1="12" x2="6" y2="12"></line><line x1="10" y1="12" x2="10" y2="12"></line><line x1="14" y1="12" x2="14" y2="12"></line><line x1="18" y1="12" x2="18" y2="12"></line><line x1="6" y1="16" x2="6" y2="16"></line><line x1="10" y1="16" x2="14" y2="16"></line><line x1="18" y1="16" x2="18" y2="16"></line></svg>`,
    count: 3
  },
  {
    id: 'mice',
    name: 'Mice',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="7" ry="7"></rect><line x1="12" y1="2" x2="12" y2="12"></line></svg>`,
    count: 2
  },
  {
    id: 'memory',
    name: 'Memory',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6" y2="6"></line><line x1="6" y1="18" x2="6" y2="18"></line></svg>`,
    count: 2
  },
  {
    id: 'storage',
    name: 'Storage',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12H2"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" y1="16" x2="6.01" y2="16"/><line x1="10" y1="16" x2="10.01" y2="16"/></svg>`,
    count: 2
  },
  {
    id: 'cooling',
    name: 'Cooling',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9.93 15.39c-1.3-1.4-2.16-3.8-1.5-6.52A9 9 0 0 1 20.36 2.5c.08-.07.2-.08.28-.01.07.08.06.2-.01.28-2.72 3.51-3.66 6.9-1.48 8.16"/><path d="M12 22a9.97 9.97 0 0 1-7.07-2.93A9.953 9.953 0 0 1 2 12a9.97 9.97 0 0 1 2.93-7.07A9.953 9.953 0 0 1 12 2"/><path d="M12 12a3 3 0 1 0 3 3 3 3 0 0 0-3-3Zm0 0V8m0 0l-2.8 2m2.8-2l2.8 2M12 12h4m0 0l-2.8-2m2.8 2l-2 2.8M12 12v4m0 0l2.8-2m-2.8 2l-2.8-2M12 12H8m0 0l2.8 2m-2.8-2l2-2.8"/></svg>`,
    count: 2
  },
  {
    id: 'cases',
    name: 'Cases',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="12" y1="14" x2="12" y2="14"></line><line x1="12" y1="6" x2="12" y2="6"></line><path d="M16 18h.01"/><path d="M8 18h.01"/></svg>`,
    count: 2
  },
  {
    id: 'audio',
    name: 'Audio',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>`,
    count: 2
  }
];

// Brands
const BRANDS = [
  'NVIDIA', 'AMD', 'Intel', 'ASUS', 'Samsung', 'LG',
  'Razer', 'Corsair', 'Logitech', 'G.Skill',
  'Western Digital', 'NZXT', 'Lian Li', 'SteelSeries', 'HyperX'
];

// Performance tiers
const PERFORMANCE_TIERS = [
  { id: 'extreme', name: 'Extreme', color: '#ff006e' },
  { id: 'high', name: 'High', color: '#a855f7' },
  { id: 'medium', name: 'Medium', color: '#3b82f6' },
  { id: 'entry', name: 'Entry', color: '#10b981' }
];

// Featured builds / recommended setups
const FEATURED_BUILDS = [
  {
    id: 'build-001',
    name: 'Ultimate Gaming Rig',
    description: 'No compromises - the absolute best gaming experience',
    price: 5499.99,
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=1200&q=90',
    products: ['cpu-002', 'gpu-001', 'ram-001', 'ssd-001', 'cool-001', 'case-001', 'mon-001'],
    performance: 'extreme',
    badge: 'Pro Choice'
  },
  {
    id: 'build-002',
    name: '4K Content Creation',
    description: 'Professional workstation for creators and streamers',
    price: 4299.99,
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=1200&q=90',
    products: ['cpu-001', 'gpu-002', 'ram-001', 'ssd-001', 'cool-002', 'case-002', 'mon-002'],
    performance: 'extreme',
    badge: 'Creator\'s Pick'
  },
  {
    id: 'build-003',
    name: 'Competitive Esports',
    description: 'High FPS, low latency for competitive gaming',
    price: 2799.99,
    image: 'https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=1200&q=90',
    products: ['cpu-004', 'gpu-003', 'ram-002', 'ssd-002', 'mon-003'],
    performance: 'high',
    badge: 'Best Value'
  }
];

// Blog posts / Tech guides
const BLOG_POSTS = [
  {
    id: 'blog-001',
    title: 'RTX 4090 vs RX 7900 XTX: The Ultimate Showdown',
    excerpt: 'We put the flagship GPUs from NVIDIA and AMD head-to-head in extensive gaming benchmarks.',
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=1200&q=90',
    author: 'Tech Team',
    date: '2024-01-25',
    category: 'Reviews',
    readTime: '8 min'
  },
  {
    id: 'blog-002',
    title: 'DDR5 vs DDR4: Is It Time to Upgrade?',
    excerpt: 'Exploring the real-world performance differences between DDR4 and DDR5 memory.',
    image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?w=1200&q=90',
    author: 'Hardware Expert',
    date: '2024-01-20',
    category: 'Guides',
    readTime: '6 min'
  },
  {
    id: 'blog-003',
    title: 'Building Your First Gaming PC in 2024',
    excerpt: 'Complete step-by-step guide for first-time PC builders with tips and recommendations.',
    image: 'https://images.unsplash.com/photo-1587202372583-58b82f4bcddc?w=1200&q=90',
    author: 'Build Specialist',
    date: '2024-01-15',
    category: 'Tutorials',
    readTime: '12 min'
  }
];

// Export all data
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    PRODUCTS,
    CATEGORIES,
    BRANDS,
    PERFORMANCE_TIERS,
    FEATURED_BUILDS,
    BLOG_POSTS
  };
}
