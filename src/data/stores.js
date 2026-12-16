// `floor` matches a value in mallInfo.floors exactly, so Directory and
// Mall Map filtering share the same strings. `x`/`y` are percentage
// coordinates used to place the store's pin on the Mall Map.

const stores = [
  { id: 1, name: 'Aurelia', category: 'Fashion', floor: 'Ground Floor', unit: 'G-12', rating: 4.8, tagline: 'Tailored eveningwear and ready-to-wear', hours: '10:00 AM – 10:00 PM', x: 22, y: 34 },
  { id: 2, name: 'Luxe & Co.', category: 'Fashion', floor: 'Ground Floor', unit: 'G-21', rating: 4.6, tagline: 'Signature leather goods and accessories', hours: '10:00 AM – 10:00 PM', x: 74, y: 30 },
  { id: 3, name: 'Velora', category: 'Beauty & Wellness', floor: 'Ground Floor', unit: 'G-08', rating: 4.7, tagline: 'Fine fragrance and skincare atelier', hours: '10:00 AM – 9:00 PM', x: 48, y: 62 },
  { id: 4, name: 'Maison Noir', category: 'Fashion', floor: 'First Floor', unit: '1-04', rating: 4.5, tagline: 'Contemporary Parisian-inspired fashion house', hours: '10:00 AM – 10:00 PM', x: 26, y: 28 },
  { id: 5, name: 'Novelle', category: 'Fashion', floor: 'First Floor', unit: '1-11', rating: 4.4, tagline: 'Modern silhouettes for everyday luxury', hours: '10:00 AM – 10:00 PM', x: 72, y: 36 },
  { id: 6, name: 'Élan', category: 'Beauty & Wellness', floor: 'First Floor', unit: '1-16', rating: 4.6, tagline: 'Spa, salon and wellness studio', hours: '10:00 AM – 9:00 PM', x: 50, y: 68 },
  { id: 7, name: 'Atelier 21', category: 'Electronics', floor: 'Second Floor', unit: '2-10', rating: 4.5, tagline: 'Curated design and consumer technology', hours: '10:00 AM – 9:00 PM', x: 30, y: 32 },
  { id: 8, name: 'Montelle', category: 'Electronics', floor: 'Second Floor', unit: '2-15', rating: 4.3, tagline: 'Premium audio, mobile and smart living', hours: '10:00 AM – 9:00 PM', x: 70, y: 60 },
]

export default stores
