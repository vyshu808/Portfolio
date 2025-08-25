'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Minus, Plus, ShoppingCart } from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  minimumOrder: number;
}

const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Prosciutto-Wrapped Figs',
    description: 'Fresh figs wrapped in prosciutto with balsamic glaze',
    price: 12,
    category: 'Appetizers',
    image: 'https://images.unsplash.com/photo-1541014741259-de529411b96a',
    minimumOrder: 20
  },
  {
    id: '2',
    name: 'Herb-Crusted Salmon',
    description: 'Atlantic salmon with fresh herbs and lemon butter sauce',
    price: 28,
    category: 'Main Courses',
    image: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927',
    minimumOrder: 10
  },
  {
    id: '3',
    name: 'Chocolate Fondant',
    description: 'Warm chocolate cake with molten center',
    price: 10,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c',
    minimumOrder: 15
  }
];

export default function OrderPage() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [eventDetails, setEventDetails] = useState({
    date: '',
    time: '',
    guests: '',
    location: '',
    type: ''
  });

  const addToCart = (itemId: string) => {
    setCart(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[itemId] > 0) {
        newCart[itemId]--;
        if (newCart[itemId] === 0) {
          delete newCart[itemId];
        }
      }
      return newCart;
    });
  };

  const getTotal = () => {
    return Object.entries(cart).reduce((total, [itemId, quantity]) => {
      const item = menuItems.find(i => i.id === itemId);
      return total + (item?.price || 0) * quantity;
    }, 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Order submitted:', { cart, eventDetails });
    // Here you would typically send the order to your backend
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[40vh] w-full">
        <Image
          src="https://images.unsplash.com/photo-1555244162-803834f70033"
          alt="Place your order"
          fill
          className="object-cover brightness-50"
          priority
        />
        <div className="container relative flex h-full flex-col items-center justify-center text-center text-white">
          <h1 className="text-4xl font-bold sm:text-5xl">Place Your Order</h1>
          <p className="mt-4 max-w-xl text-lg">
            Select from our premium catering menu and customize your event
          </p>
        </div>
      </section>

      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Menu Selection */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Menu Selection</h2>
            <div className="grid gap-6">
              {menuItems.map((item) => (
                <Card key={item.id}>
                  <div className="flex flex-col sm:flex-row">
                    <div className="relative h-48 sm:h-auto sm:w-48">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover rounded-t-lg sm:rounded-l-lg sm:rounded-t-none"
                      />
                    </div>
                    <CardContent className="flex-1 p-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-xl font-semibold">{item.name}</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {item.description}
                          </p>
                          <p className="text-sm text-muted-foreground mt-2">
                            Minimum order: {item.minimumOrder} pieces
                          </p>
                        </div>
                        <p className="text-lg font-semibold">${item.price}</p>
                      </div>
                      <div className="flex items-center gap-4 mt-4">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="text-lg font-medium">
                          {cart[item.id] || 0}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => addToCart(item.id)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <h2 className="text-2xl font-bold">Order Summary</h2>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Event Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={eventDetails.date}
                        onChange={(e) =>
                          setEventDetails({ ...eventDetails, date: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="time">Event Time</Label>
                      <Input
                        id="time"
                        type="time"
                        value={eventDetails.time}
                        onChange={(e) =>
                          setEventDetails({ ...eventDetails, time: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="guests">Number of Guests</Label>
                      <Input
                        id="guests"
                        type="number"
                        min="1"
                        value={eventDetails.guests}
                        onChange={(e) =>
                          setEventDetails({ ...eventDetails, guests: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Event Location</Label>
                      <Input
                        id="location"
                        value={eventDetails.location}
                        onChange={(e) =>
                          setEventDetails({ ...eventDetails, location: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="type">Event Type</Label>
                      <Select
                        value={eventDetails.type}
                        onValueChange={(value) =>
                          setEventDetails({ ...eventDetails, type: value })
                        }
                      >
                        <SelectTrigger id="type">
                          <SelectValue placeholder="Select event type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="wedding">Wedding</SelectItem>
                          <SelectItem value="corporate">Corporate Event</SelectItem>
                          <SelectItem value="birthday">Birthday Party</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between text-lg font-semibold">
                      <span>Total</span>
                      <span>${getTotal().toFixed(2)}</span>
                    </div>
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Place Order
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}