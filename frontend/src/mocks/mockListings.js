const mockItems = [
  {
    id: 'c1-1',
    title: 'Classic Cotton T-Shirt',
    price: '12.99',
    images: [{ url: 'https://via.placeholder.com/400x400?text=T-Shirt' }],
    size: 'M',
    color: 'White',
    brand: 'Everyday',
    category: 'Clothing',
    condition: 'New',
    postedAt: '2024-10-01T10:00:00Z',
    seller: {
      id: 's1',
      displayName: 'Alem Fashion',
      email: 'alem@example.com',
      phone: '+251912345678',
      location: 'Addis Ababa',
      address: 'Bole, Addis Ababa, Ethiopia',
      rating: 4.6,
    },
  },
  {
    id: 'c1-2',
    title: 'Denim Jacket',
    price: '48.00',
    images: [{ url: 'https://via.placeholder.com/400x400?text=Jacket' }],
    size: 'L',
    color: 'Blue',
    brand: 'DenimCo',
    category: 'Clothing',
    condition: 'Used - Like New',
    postedAt: '2024-09-10T08:30:00Z',
    seller: {
      id: 's2',
      displayName: 'Denim Store',
      email: 'contact@denimco.example',
      phone: '+251911223344',
      location: 'Addis Ababa',
      address: 'Kazanchis, Addis Ababa',
      rating: 4.2,
    },
  },
  {
    id: 'f1-1',
    title: 'Running Sneakers',
    price: '59.50',
    images: [{ url: 'https://via.placeholder.com/400x400?text=Sneakers' }],
    size: '9',
    color: 'Black',
    brand: 'Sprint',
    category: 'Footwear',
    condition: 'New',
    postedAt: '2024-11-01T12:00:00Z',
    seller: {
      id: 's3',
      displayName: 'RunShop',
      email: 'sales@runshop.example',
      phone: '+251922334455',
      location: 'Bahir Dar',
      address: 'Kazanchis',
      rating: 4.8,
    },
  },
  {
    id: 'a1-1',
    title: 'Leather Belt',
    price: '19.00',
    images: [{ url: 'https://via.placeholder.com/400x400?text=Belt' }],
    size: '',
    color: 'Brown',
    brand: 'BeltWorks',
    category: 'Accessories',
    postedAt: '2024-08-20T09:00:00Z',
    seller: {
      id: 's4',
      displayName: 'Accessories Hub',
      email: 'info@accessories.example',
      phone: '+251933556677',
      location: 'Gondar',
      address: 'Near Market',
      rating: 4.0,
    },
  },
  {
    id: 'b1-1',
    title: 'Canvas Tote Bag',
    price: '22.00',
    images: [{ url: 'https://via.placeholder.com/400x400?text=Tote+Bag' }],
    size: '',
    color: 'Natural',
    brand: 'CarryAll',
    category: 'Bags',
    postedAt: '2024-07-15T11:10:00Z',
    seller: {
      id: 's5',
      displayName: 'BagCorner',
      email: 'hello@bagcorner.example',
      phone: '+251944112233',
      location: 'Adama',
      address: 'Main St.',
      rating: 3.9,
    },
  },
  {
    id: 'j1-1',
    title: 'Gold Plated Necklace',
    price: '120.00',
    images: [{ url: 'https://via.placeholder.com/400x400?text=Necklace' }],
    size: '',
    color: 'Gold',
    brand: 'Shine',
    category: 'Jewelry',
    postedAt: '2024-06-01T14:00:00Z',
    seller: {
      id: 's6',
      displayName: 'Shine Store',
      email: 'support@shine.example',
      phone: '+251955667788',
      location: 'Mekele',
      address: 'Market Road',
      rating: 4.7,
    },
  },
  {
    id: 'beauty1-1',
    title: 'Natural Lip Balm Set',
    price: '8.99',
    images: [{ url: 'https://via.placeholder.com/400x400?text=Lip+Balm' }],
    category: 'Beauty',
    brand: 'Glow',
    postedAt: '2024-05-03T10:00:00Z',
    seller: {
      id: 's7',
      displayName: 'Glow Cosmetics',
      email: 'orders@glow.example',
      phone: '+251977889900',
      location: 'Dire Dawa',
      address: 'Cosmetics Ave',
      rating: 4.1,
    },
  },
  {
    id: 'kids1-1',
    title: "Kids' Cartoon T-Shirt",
    price: '9.50',
    images: [{ url: 'https://via.placeholder.com/400x400?text=Kids+T-Shirt' }],
    size: 'S',
    color: 'Yellow',
    brand: 'TinyTrend',
    category: 'Kids',
    postedAt: '2024-09-01T09:00:00Z',
    seller: {
      id: 's8',
      displayName: 'TinyTrend Kids',
      email: 'kids@tinytrend.example',
      phone: '+251988776655',
      location: 'Hawassa',
      address: 'Kids Market',
      rating: 4.3,
    },
  },
  {
    id: 'sports1-1',
    title: 'Yoga Mat',
    price: '25.00',
    images: [{ url: 'https://via.placeholder.com/400x400?text=Yoga+Mat' }],
    category: 'Sports',
    brand: 'Flex',
    postedAt: '2024-10-22T07:45:00Z',
    seller: {
      id: 's9',
      displayName: 'Flex Sports',
      email: 'contact@flex.example',
      phone: '+251900112233',
      location: 'Addis Ababa',
      address: 'Fitness Rd',
      rating: 4.0,
    },
  },
  {
    id: 'home1-1',
    title: 'Decorative Cushion',
    price: '15.00',
    images: [{ url: 'https://via.placeholder.com/400x400?text=Cushion' }],
    category: 'Home & Living',
    brand: 'CozyHome',
    postedAt: '2024-04-18T16:00:00Z',
    seller: {
      id: 's10',
      displayName: 'CozyHome',
      email: 'home@cozy.example',
      phone: '+251911998877',
      location: 'Gondar',
      address: 'Furniture St',
      rating: 3.8,
    },
  },
  {
    id: 'elec1-1',
    title: 'Bluetooth Headset',
    price: '34.99',
    images: [{ url: 'https://via.placeholder.com/400x400?text=Headset' }],
    category: 'Electronics',
    brand: 'SoundX',
    postedAt: '2024-11-05T13:20:00Z',
    seller: {
      id: 's11',
      displayName: 'SoundX Store',
      email: 'support@soundx.example',
      phone: '+251922445566',
      location: 'Addis Ababa',
      address: 'Electronics Hub',
      rating: 4.4,
    },
  },
];

export function getMockListings(params = {}) {
  const { category, search, minPrice, maxPrice, size, color, brand } = params;

  let results = [...mockItems];

  if (category) {
    results = results.filter((i) => (i.category || '').toLowerCase() === String(category).toLowerCase());
  }

  if (search) {
    const s = String(search).toLowerCase();
    results = results.filter((i) => (i.title || '').toLowerCase().includes(s) || (i.brand || '').toLowerCase().includes(s));
  }

  if (minPrice) {
    const min = parseFloat(minPrice);
    if (!Number.isNaN(min)) results = results.filter((i) => parseFloat(i.price) >= min);
  }

  if (maxPrice) {
    const max = parseFloat(maxPrice);
    if (!Number.isNaN(max)) results = results.filter((i) => parseFloat(i.price) <= max);
  }

  if (size) {
    const s = String(size).toLowerCase();
    results = results.filter((i) => (i.size || '').toLowerCase() === s);
  }

  if (color) {
    const c = String(color).toLowerCase();
    results = results.filter((i) => (i.color || '').toLowerCase() === c);
  }

  if (brand) {
    const b = String(brand).toLowerCase();
    results = results.filter((i) => (i.brand || '').toLowerCase() === b);
  }

  return {
    listings: results,
    total: results.length,
  };
}

export default mockItems;

export function getMockListingById(id) {
  const item = mockItems.find((i) => String(i.id) === String(id));
  return item || null;
}
