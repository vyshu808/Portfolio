import Image from 'next/image';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Utensils, Coffee, Cake, Wine } from 'lucide-react';

const menuCategories = [
  {
    title: 'Appetizers',
    icon: Utensils,
    items: [
      {
        name: 'Prosciutto-Wrapped Figs',
        description: 'Fresh figs wrapped in prosciutto with balsamic glaze',
        price: '$12',
        image: 'https://images.unsplash.com/photo-1541014741259-de529411b96a'
      },
      {
        name: 'Truffle Arancini',
        description: 'Crispy risotto balls with black truffle and mozzarella',
        price: '$14',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836'
      },
      {
        name: 'Seafood Ceviche',
        description: 'Fresh seafood marinated in citrus with avocado',
        price: '$16',
        image: 'https://images.unsplash.com/photo-1532650919896-c50c10dda92e'
      }
    ]
  },
  {
    title: 'Main Courses',
    icon: Coffee,
    items: [
      {
        name: 'Herb-Crusted Salmon',
        description: 'Atlantic salmon with fresh herbs and lemon butter sauce',
        price: '$28',
        image: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927'
      },
      {
        name: 'Braised Short Ribs',
        description: 'Slow-cooked beef short ribs with root vegetables',
        price: '$32',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947'
      },
      {
        name: 'Vegetable Wellington',
        description: 'Roasted vegetables wrapped in puff pastry',
        price: '$24',
        image: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5'
      }
    ]
  },
  {
    title: 'Desserts',
    icon: Cake,
    items: [
      {
        name: 'Chocolate Fondant',
        description: 'Warm chocolate cake with molten center',
        price: '$10',
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c'
      },
      {
        name: 'Crème Brûlée',
        description: 'Classic vanilla custard with caramelized sugar',
        price: '$9',
        image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc'
      },
      {
        name: 'Berry Pavlova',
        description: 'Light meringue with fresh berries and cream',
        price: '$11',
        image: 'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81'
      }
    ]
  },
  {
    title: 'Beverages',
    icon: Wine,
    items: [
      {
        name: 'Signature Cocktails',
        description: 'Custom-crafted cocktails for your event',
        price: 'From $8',
        image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b'
      },
      {
        name: 'Wine Selection',
        description: 'Curated wine list featuring local and international wines',
        price: 'From $30',
        image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3'
      },
      {
        name: 'Mocktail Bar',
        description: 'Creative non-alcoholic beverages',
        price: 'From $6',
        image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813'
      }
    ]
  }
];

export default function MenuPage() {
  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Our Menu</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover our carefully curated menu featuring fresh, seasonal ingredients and innovative culinary creations.
        </p>
      </div>

      <div className="space-y-20">
        {menuCategories.map((category, index) => (
          <section key={index}>
            <div className="flex items-center gap-2 mb-8">
              <category.icon className="h-8 w-8" />
              <h2 className="text-3xl font-semibold">{category.title}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.items.map((item, itemIndex) => (
                <Card key={itemIndex} className="overflow-hidden">
                  <div className="relative h-48">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <h3 className="text-xl font-semibold">{item.name}</h3>
                    <span className="text-lg font-semibold text-primary">
                      {item.price}
                    </span>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}