import { Button } from '@/components/ui/button';
import { Award, ChevronRight, Star, Gift, Zap, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';
import { Badge } from '@/components/ui/badge';

export function Rewards() {
  const tiers = [
    { title: 'Member', points: '0-999 pts', icon: <Star className="w-6 h-6" />, color: 'primary' },
    { title: 'Silver', points: '1,000 pts', icon: <Star className="w-6 h-6" />, color: 'gray-400' },
    { title: 'Red', points: '5,000 pts', icon: <Star className="w-6 h-6" />, color: 'primary' },
    { title: 'Signature', points: '10,000+ pts', icon: <Star className="w-6 h-6" />, color: 'accent-gold' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent)]" />
        <div className="container relative z-10 flex flex-col items-center text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md border border-white/30 px-6 py-2 rounded-full text-sm font-bold tracking-widest uppercase"
          >
            <Award className="w-5 h-5 text-accent-gold" />
            <span>Chick-fil-A One®</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-extrabold max-w-4xl leading-tight"
          >
            The More You Eat, <br />The More You <span className="italic underline underline-offset-8 decoration-accent-gold">Earn.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-white/80 max-w-2xl leading-relaxed"
          >
            Earning points is easy. Redeeming for your favorites is even easier. Join today and get 500 bonus points on your first order.
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="bg-white text-primary hover:bg-cream rounded-full px-12 py-8 text-xl font-bold shadow-2xl">Join for Free</Button>
            <Button size="lg" variant="outline" className="text-white border-white border-2 hover:bg-white/10 rounded-full px-12 py-8 text-xl font-bold">Sign In</Button>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif font-bold">How it Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Zap className="w-12 h-12" />, title: 'Earn Points', desc: 'Earn 10 points for every $1 you spend. The more you spend, the more you win.' },
              { icon: <Gift className="w-12 h-12" />, title: 'Redeem Rewards', desc: 'Choice of nuggets, sandwiches, and treats. Rewards start at just 200 points.' },
              { icon: <Smartphone className="w-12 h-12" />, title: 'Exclusive Treats', desc: 'Get surprise rewards from your local restaurant just for being a member.' },
            ].map((step, idx) => (
              <div key={idx} className="text-center space-y-6 group">
                <div className="w-24 h-24 rounded-3xl bg-secondary flex items-center justify-center mx-auto text-primary group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tiers Section */}
      <section className="py-24 bg-cream/50">
        <div className="container">
          <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-lg border border-primary/5">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-12 mb-20">
              <div className="text-center lg:text-left space-y-6">
                <h2 className="text-4xl md:text-5xl font-serif font-bold">Membership Tiers</h2>
                <p className="text-xl text-muted-foreground max-w-xl">Progress through our tiers to unlock faster earning and exclusive benefits.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {tiers.map((tier) => (
                <div 
                  key={tier.title} 
                  className={`p-10 rounded-3xl text-center space-y-6 border-2 transition-all duration-300 hover:shadow-xl ${
                    tier.title === 'Signature' ? 'border-accent-gold bg-accent-gold/5' : 'border-muted hover:border-primary/20'
                  }`}
                >
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto ${
                     tier.title === 'Signature' ? 'bg-accent-gold text-white' : 'bg-muted text-gray-500'
                  }`}>{tier.icon}</div>
                  <div>
                    <h3 className="text-2xl font-bold">{tier.title}</h3>
                    <p className="text-sm font-bold text-muted-foreground uppercase mt-1">{tier.points}</p>
                  </div>
                  <ul className="text-sm space-y-3 text-muted-foreground text-left mx-auto max-w-[180px]">
                    {['Earn Rewards', 'Bonus Treats', 'Special Benefits'].map(b => (
                      <li key={b} className="flex items-center space-x-2 text-charcoal font-medium">
                        <ChevronRight className="w-4 h-4 text-primary" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Rewards Grid */}
      <section className="py-24 bg-white">
        <div className="container">
          <h2 className="text-4xl font-serif font-bold mb-16">What can you earn?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Small Waffle Fries', pts: '200', img: 'https://images.unsplash.com/photo-1573015084185-7205a3a74c1e?auto=format&fit=crop&q=80&w=400' },
              { name: 'Chocolate Chunk Cookie', pts: '250', img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=400' },
              { name: 'Regular Lemonade', pts: '300', img: 'https://images.unsplash.com/photo-1523413555809-0fb8a4a2c71c?auto=format&fit=crop&q=80&w=400' },
              { name: 'Chicken Biscuit', pts: '350', img: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=400' },
            ].map((item, idx) => (
              <div key={idx} className="group bg-cream rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-lg mb-1">{item.name}</h4>
                  <p className="text-primary font-bold">{item.pts} Points</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
