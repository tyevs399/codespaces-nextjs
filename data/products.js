export const products = [
  {
    id: 'headphones',
    name: 'QuietComfort Ultra Headphones',
    brand: 'Bose',
    category: 'Audio',
    price: 499,
    rating: '4.9',
    reviews: 128,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',
    badge: 'BESTSELLER',
    tone: 'lavender',
    description:
      'A calmer commute, a more focused workday, and a little more room for the music you love.',
  },
  {
    id: 'speaker',
    name: 'Era 100 Wireless Speaker',
    brand: 'Sonos',
    category: 'Audio',
    price: 299,
    rating: '4.8',
    reviews: 86,
    image:
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85',
    badge: 'BC PICK',
    tone: 'peach',
    description:
      'A clean, considered speaker for bringing more of your favourite playlists into the room.',
  },
  {
    id: 'keyboard',
    name: 'Studio Mechanical Keyboard',
    brand: 'NuPhy',
    category: 'Desk',
    price: 189,
    rating: '4.7',
    reviews: 54,
    image:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85',
    badge: 'JUST IN',
    tone: 'blue',
    description:
      'A tactile desk companion for the notes, ideas, and projects that add up.',
  },
  {
    id: 'camera',
    name: 'X100V Digital Camera',
    brand: 'Fujifilm',
    category: 'Outdoor & Travel',
    price: 1799,
    rating: '4.9',
    reviews: 213,
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85',
    badge: '',
    tone: 'sand',
    description:
      'A creative companion for taking the scenic route and keeping the moments you want to revisit.',
  },
  {
    id: 'watch',
    name: 'ScanWatch Nova',
    brand: 'Withings',
    category: 'Wearables',
    price: 599,
    rating: '4.6',
    reviews: 47,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85',
    badge: '',
    tone: 'mint',
    description:
      'A refined everyday watch with helpful health and activity insights.',
  },
  {
    id: 'lamp',
    name: 'Form LED Desk Light',
    brand: 'Gantri',
    category: 'Home',
    price: 248,
    rating: '4.8',
    reviews: 32,
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85',
    badge: 'LOW IMPACT',
    tone: 'yellow',
    description:
      'Thoughtful lighting for a work surface that deserves more than an overhead bulb.',
  },
  {
    id: 'drone',
    name: 'Mini 4 Pro Drone',
    brand: 'DJI',
    category: 'Outdoor & Travel',
    price: 1149,
    rating: '4.9',
    reviews: 101,
    image:
      'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=900&q=85',
    badge: '',
    tone: 'blue',
    description:
      'A fresh perspective on familiar places and a little more possibility for your next adventure.',
  },
  {
    id: 'projector',
    name: 'Freestyle Portable Projector',
    brand: 'Samsung',
    category: 'Home',
    price: 899,
    rating: '4.7',
    reviews: 63,
    image:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=85',
    badge: 'STAFF PICK',
    tone: 'peach',
    description:
      'A flexible way to turn your favourite room into the best seat in the house.',
  },
  {
    id: 'smart-lock',
    name: 'Smart Lock U100',
    brand: 'Aqara',
    category: 'Smart Home & Security',
    price: 349,
    rating: '4.8',
    reviews: 76,
    image:
      'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=85',
    badge: 'SMARTER LIVING',
    tone: 'mint',
    description:
      'A considered upgrade for making your front door feel a little more in step with your home.',
  },
  {
    id: 'mesh-wifi',
    name: 'Max 7 Mesh Wi-Fi System',
    brand: 'eero',
    category: 'Mobile & Connectivity',
    price: 899,
    rating: '4.7',
    reviews: 41,
    image:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85',
    badge: 'JUST IN',
    tone: 'blue',
    description:
      'A more considered foundation for all the devices that share your home network.',
  },
  {
    id: 'gaming-handheld',
    name: 'Pocket 5 Gaming Handheld',
    brand: 'Retroid',
    category: 'Gaming',
    price: 329,
    rating: '4.8',
    reviews: 59,
    image:
      'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=85',
    badge: 'ON THE GO',
    tone: 'lavender',
    description:
      'A handheld-sized invitation to take your downtime on the road.',
  },
  {
    id: 'solar-panel',
    name: '110W Portable Solar Panel',
    brand: 'EcoFlow',
    category: 'Power & Energy',
    price: 329,
    rating: '4.7',
    reviews: 38,
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=85',
    badge: 'LOW IMPACT',
    tone: 'yellow',
    description:
      'A portable power companion for campsites, cabins, and off-grid moments in BC.',
  },
]

export const categories = [
  'All gear',
  'Audio',
  'Desk',
  'Home',
  'Wearables',
  'Outdoor & Travel',
  'Smart Home & Security',
  'Mobile & Connectivity',
  'Gaming',
  'Power & Energy',
]

export const money = (amount) =>
  new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    maximumFractionDigits: 0,
  }).format(amount)
