export type Product = {
  id: string
  name: string
  colour: string
  price: number
  salePrice?: number
  image: string
  hoverImage: string
  category: string
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Court Low',
    colour: 'Off white leather',
    price: 120,
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&h=800&fit=crop&q=80',
    category: 'Trainers',
  },
  {
    id: '2',
    name: 'Court Low',
    colour: 'Black leather',
    price: 120,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=800&fit=crop&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=800&fit=crop&q=80',
    category: 'Trainers',
  },
  {
    id: '3',
    name: 'Trail Runner 2',
    colour: 'Moss green',
    price: 135,
    image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&h=800&fit=crop&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop&q=80',
    category: 'Running',
  },
  {
    id: '4',
    name: 'Road Runner',
    colour: 'Slate blue',
    price: 125,
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&h=800&fit=crop&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&h=800&fit=crop&q=80',
    category: 'Running',
  },
  {
    id: '5',
    name: 'Chelsea Boot',
    colour: 'Tan suede',
    price: 165,
    image: 'https://images.unsplash.com/photo-1638247025967-b4cc78a36593?w=800&h=800&fit=crop&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&h=800&fit=crop&q=80',
    category: 'Boots',
  },
  {
    id: '6',
    name: 'Derby Boot',
    colour: 'Dark brown leather',
    price: 180,
    image: 'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=800&h=800&fit=crop&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&h=800&fit=crop&q=80',
    category: 'Boots',
  },
  {
    id: '7',
    name: 'Canvas Plimsoll',
    colour: 'Natural',
    price: 65,
    salePrice: 45,
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&h=800&fit=crop&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&h=800&fit=crop&q=80',
    category: 'Trainers',
  },
  {
    id: '8',
    name: 'Merino Runner',
    colour: 'Light grey',
    price: 110,
    salePrice: 79,
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=800&fit=crop&q=80',
    category: 'Running',
  },
]

export const categories = [
  {
    name: 'Running',
    count: 24,
    image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&h=800&fit=crop&q=80',
  },
  {
    name: 'Everyday',
    count: 38,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=800&fit=crop&q=80',
  },
  {
    name: 'Boots',
    count: 19,
    image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&h=800&fit=crop&q=80',
  },
]
