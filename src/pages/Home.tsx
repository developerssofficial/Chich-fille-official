import { ArrowRight, ChevronRight, Star, Clock, MapPin, Award, Smartphone, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MENU_ITEMS } from '@/types';
import { useStore } from '@/store/useStore';
import { Badge } from '@/components/ui/badge';

export function Home() {
  const { addToCart } = useStore();
  const featured = MENU_ITEMS.filter(item => item.featured);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden bg-cream">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-1 text-sm font-bold rounded-full">
              Voted #1 in Customer Satisfaction
            </Badge>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-extrabold leading-[1.1] tracking-tight">
              It's More Than a <span className="text-primary">Meal.</span><br />
              It's a <span className="italic">Moment.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
              Experience the warm hospitality and the original chicken sandwich that started it all. Hand-breaded, pressure-cooked, and served with a smile.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/menu">
                <Button size="lg" className="w-full sm:w-auto rounded-full text-lg h-16 px-10 font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
                  Order Now <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/rewards">
                <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full text-lg h-16 px-10 font-bold border-2 hover:bg-white transition-all">
                  Join Rewards
                </Button>
              </Link>
            </div>
            
            <div className="flex items-center space-x-6 pt-4 text-sm font-medium">
              <div className="flex items-center text-accent-gold">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-4 h-4 fill-current" />)}
                <span className="ml-2 text-charcoal">4.9 App Store Rating</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-primary/5 rounded-full blur-3xl animate-pulse" />
            <img 
              src="https://images.unsplash.com/photo-1606755962773-d323305163c6?auto=format&fit=crop&q=80&w=1000" 
              alt="Chick-fil-A Sandwich" 
              className="relative w-full h-auto drop-shadow-2xl rounded-2xl transform hover:scale-105 transition-transform duration-700"
            />
            {/* Floaties */}
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center space-x-3"
            >
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Fastest Pickup</p>
                <p className="font-bold">Under 5 mins</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-serif font-bold">Bestsellers You'll Crave</h2>
              <p className="text-lg text-muted-foreground">Hand-crafted with the finest ingredients, everyday.</p>
            </div>
            <Link to="/menu" className="group text-primary font-bold flex items-center space-x-2 text-lg">
              <span>View Full Menu</span>
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featured.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-cream/50 rounded-3xl p-6 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-primary/10"
              >
                <div className="relative overflow-hidden rounded-2xl mb-6">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full aspect-square object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                    {item.calories} Cal
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{item.name}</h3>
                <p className="text-muted-foreground text-sm line-clamp-2 mb-6">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-charcoal">${item.price.toFixed(2)}</span>
                  <Button 
                    onClick={() => addToCart(item)}
                    size="icon" 
                    className="rounded-full w-12 h-12 shadow-md hover:scale-110 transition-transform"
                  >
                    <Plus className="w-6 h-6" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rewards Banner */}
      <section className="py-24 bg-primary overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent)]" />
        <div className="container relative z-10">
          <div className="bg-white/10 backdrop-blur-md rounded-[2.5rem] p-8 md:p-16 border border-white/20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 bg-accent-gold text-charcoal px-4 py-1 rounded-full font-bold text-sm">
                <Award className="w-4 h-4" />
                <span>CHICK-FIL-A ONE®</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight">
                Get Rewarded for Every Delicious Bite.
              </h2>
              <p className="text-xl text-white/80 leading-relaxed max-w-xl">
                Join Chick-fil-A One® to earn points on every order, receive surprise treats, and climb tiers for even exclusive benefits.
              </p>
              <ul className="space-y-4">
                {['Earn points on every order', 'Receive a birthday reward', 'Exclusive member-only treats'].map((track) => (
                  <li key={track} className="flex items-center space-x-3 text-white font-medium">
                    <div className="w-6 h-6 bg-accent-gold rounded-full flex items-center justify-center text-charcoal">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                    <span>{track}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" className="bg-white text-primary hover:bg-cream rounded-full px-10 font-bold text-lg h-16">
                Join for Free
              </Button>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1541167760496-162955ed8a2f?auto=format&fit=crop&q=80&w=800" 
                alt="App Interface" 
                className="w-full max-w-md mx-auto drop-shadow-2xl rounded-3xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-accent-gold p-6 rounded-2xl shadow-xl">
                <p className="text-charcoal font-bold text-3xl">500+</p>
                <p className="text-charcoal/70 text-sm font-medium">Points on Signup</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* App Promo */}
      <section className="py-24 bg-cream">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="bg-primary/10 w-full aspect-square rounded-full absolute -z-10 blur-3xl scale-125" />
              <img 
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800" 
                alt="Phone mockup" 
                className="w-full drop-shadow-2xl rounded-[3rem]"
              />
            </div>
            <div className="space-y-8 order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-serif font-bold">Skip the Line, Order on the App.</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Download the Chick-fil-A App for the fastest way to get your favorites. Save your orders, pay ahead, and skip the line completely.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button variant="outline" className="h-16 px-8 rounded-2xl border-2 flex items-center space-x-3 hover:bg-white transition-all">
                  <Smartphone className="w-6 h-6" />
                  <div className="text-left">
                    <p className="text-[10px] uppercase font-bold opacity-60">Download on the</p>
                    <p className="text-lg font-bold">App Store</p>
                  </div>
                </Button>
                <Button variant="outline" className="h-16 px-8 rounded-2xl border-2 flex items-center space-x-3 hover:bg-white transition-all">
                  <Smartphone className="w-6 h-6" />
                  <div className="text-left">
                    <p className="text-[10px] uppercase font-bold opacity-60">Get it on</p>
                    <p className="text-lg font-bold">Google Play</p>
                  </div>
                </Button>
              </div>
              <div className="flex items-center space-x-6 p-6 bg-white rounded-3xl border border-primary/5 shadow-sm">
                <div className="w-24 h-24 bg-muted rounded-xl flex items-center justify-center font-bold text-muted-foreground">QR CODE</div>
                <div>
                  <p className="font-bold">Scan to Download</p>
                  <p className="text-sm text-muted-foreground">Open your camera to get started</p>
                </div>
              </div>
            </div>
        </div>
      </section>

      {/* Community Impact */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
            <h2 className="text-4xl md:text-5xl font-serif font-bold">More Than Chicken</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We are committed to making a difference in the lives of those we serve, through scholarships, food donations, and local community support.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: 'Meals Donated', value: '15M+', color: 'text-primary' },
              { label: 'Scholarships Awarded', value: '$100M+', color: 'text-primary' },
              { label: 'Operator-led Programs', value: '2,600+', color: 'text-primary' },
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-cream/30 p-12 rounded-[2rem] text-center space-y-4 border border-primary/5"
              >
                <p className={`text-6xl font-serif font-bold ${stat.color}`}>{stat.value}</p>
                <p className="text-lg font-medium text-charcoal">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
