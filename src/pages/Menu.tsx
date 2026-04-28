import { MENU_ITEMS } from '@/types';
import { useStore } from '@/store/useStore';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, SlidersHorizontal, Plus, Info } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function Menu() {
  const { addToCart } = useStore();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Sandwiches', 'Chicken', 'Salads', 'Sides', 'Breakfast', 'Drinks', 'Treats'];

  const filteredItems = MENU_ITEMS.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-cream/30 min-h-screen pb-24">
      {/* Header */}
      <div className="bg-white border-b py-12">
        <div className="container">
          <h1 className="text-5xl font-serif font-bold mb-8 text-center">Our Delicious Menu</h1>
          
          <div className="flex flex-col md:flex-row gap-6 items-center max-w-4xl mx-auto">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input 
                placeholder="Search menu items..." 
                className="pl-12 h-14 rounded-full border-2 focus-visible:ring-primary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" className="rounded-full h-14 px-8 border-2 font-bold w-full md:w-auto">
              <SlidersHorizontal className="mr-2 w-5 h-5" /> Filters
            </Button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="sticky top-20 z-40 bg-white/80 backdrop-blur-md border-b">
        <div className="container py-4 flex justify-center">
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
            <TabsList className="bg-transparent w-full justify-start md:justify-center overflow-x-auto h-auto p-0 gap-2">
              {categories.map((cat) => (
                <TabsTrigger 
                  key={cat} 
                  value={cat}
                  className="rounded-full px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-white font-bold transition-all whitespace-nowrap hover:bg-muted"
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="container py-12">
        <div className="mb-8 flex items-center justify-between">
          <p className="text-muted-foreground font-medium">
            Showing <span className="text-charcoal font-bold">{filteredItems.length}</span> items
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-primary/10 group flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <Badge className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-charcoal shadow-sm border-none">
                    {item.calories} Cal
                  </Badge>
                  {item.featured && (
                    <Badge variant="destructive" className="absolute top-4 right-4 shadow-sm">
                      Bestseller
                    </Badge>
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent flex justify-end transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <Button size="sm" variant="secondary" className="rounded-full font-bold">
                       <Info className="w-4 h-4 mr-2" /> Details
                    </Button>
                  </div>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors line-clamp-1">{item.name}</h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 mb-6 flex-grow">{item.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-muted">
                    <span className="text-2xl font-bold">${item.price.toFixed(2)}</span>
                    <Button 
                      onClick={() => addToCart(item)}
                      className="rounded-full px-6 font-bold shadow-md hover:scale-105 transition-transform"
                    >
                      <Plus className="w-5 h-5 mr-1" /> Add
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredItems.length === 0 && (
          <div className="py-24 text-center">
            <div className="bg-muted w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-2">No items found</h3>
            <p className="text-muted-foreground">Try adjusting your search or category filters.</p>
            <Button 
              variant="link" 
              className="text-primary font-bold mt-4"
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
            >
              Clear all filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
