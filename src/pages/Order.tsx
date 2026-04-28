import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingBag, ChevronRight, MapPin, CreditCard, Clock, Truck, Store, Trash2, Plus, Minus, Utensils, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Separator } from '@/components/ui/separator';

export function Order() {
  const { cart, location, updateQuantity, removeFromCart, clearCart } = useStore();
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  if (cart.length === 0) {
    return (
      <div className="container py-24 text-center space-y-8">
        <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
          <ShoppingBag className="w-16 h-16 text-primary" />
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-serif font-bold">Your bag is empty</h1>
          <p className="text-xl text-muted-foreground max-w-md mx-auto">Looks like you haven't added any Chick-fil-A favorites yet. Let's fix that!</p>
        </div>
        <Link to="/menu">
          <Button size="lg" className="rounded-full px-12 h-16 text-xl font-bold">View Menu</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-cream/30 min-h-screen py-16">
      <div className="container">
        <h1 className="text-4xl font-serif font-bold mb-12 flex items-center space-x-4">
          <ShoppingBag className="w-10 h-10 text-primary" />
          <span>Checkout</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-8">
            {/* Location Selection */}
            <Card className="rounded-[2rem] border-none shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                   <MapPin className="text-primary w-5 h-5" /> Pickup Location
                </CardTitle>
                <Link to="/locations">
                  <Button variant="link" className="text-primary font-bold">Change</Button>
                </Link>
              </CardHeader>
              <CardContent>
                {location ? (
                  <div className="flex items-center justify-between p-4 bg-muted rounded-2xl">
                    <div>
                      <h4 className="font-bold">{location.name}</h4>
                      <p className="text-sm text-muted-foreground">{location.address}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-primary uppercase">Estimated Wait</p>
                      <p className="font-bold">5-10 mins</p>
                    </div>
                  </div>
                ) : (
                  <Button variant="outline" className="w-full h-16 rounded-2xl border-dashed border-2 flex items-center space-x-3 text-muted-foreground">
                    <MapPin className="w-5 h-5" />
                    <span>Select a restaurant to continue</span>
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Delivery/Pickup Toggle */}
            <div className="grid grid-cols-2 gap-4">
              <button className="bg-white p-6 rounded-[2rem] border-2 border-primary shadow-sm flex items-center justify-center space-x-3">
                <Store className="w-6 h-6 text-primary" />
                <span className="font-bold">Pickup</span>
              </button>
              <button className="bg-white p-6 rounded-[2rem] border-2 border-transparent hover:border-primary/20 shadow-sm flex items-center justify-center space-x-3 opacity-60">
                <Truck className="w-6 h-6 text-muted-foreground" />
                <span className="font-bold text-muted-foreground">Delivery</span>
              </button>
            </div>

            {/* Cart Items */}
            <Card className="rounded-[2rem] border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                   <Utensils className="text-primary w-5 h-5" /> Your Order
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <img src={item.image} alt={item.name} className="w-20 h-20 rounded-2xl object-cover shadow-sm" />
                    <div className="flex-grow min-w-0">
                      <h4 className="font-bold text-lg leading-tight truncate">{item.name}</h4>
                      <p className="text-muted-foreground text-sm flex items-center gap-2 mt-1">
                        <Clock className="w-3 h-3" /> {item.calories} Calories
                      </p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center space-x-3 bg-muted rounded-full p-1 px-2">
                           <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="hover:text-primary"><Minus className="w-4 h-4" /></button>
                           <span className="font-bold min-w-[20px] text-center">{item.quantity}</span>
                           <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="hover:text-primary"><Plus className="w-4 h-4" /></button>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                          <button onClick={() => removeFromCart(item.id)} className="text-muted-foreground hover:text-destructive"><Trash2 className="w-5 h-5" /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <Separator />
                <Button variant="ghost" className="text-destructive font-bold" onClick={clearCart}>
                  Clear All
                </Button>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card className="rounded-[2rem] border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                   <CreditCard className="text-primary w-5 h-5" /> Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex p-4 border rounded-2xl items-center justify-between hover:border-primary/50 cursor-pointer transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-8 bg-black rounded flex items-center justify-center text-white text-[10px] font-bold">APPLE PAY</div>
                    <span className="font-medium">Apple Pay</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="flex p-4 border rounded-2xl items-center justify-between hover:border-primary/50 cursor-pointer transition-colors">
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-12 h-12 text-primary" />
                    <span className="font-medium">Credit or Debit Card</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-4 sticky top-32">
            <Card className="rounded-[2rem] border-none shadow-lg overflow-hidden">
              <div className="bg-primary p-6 text-white text-center">
                <h3 className="text-2xl font-serif font-bold">Order Summary</h3>
              </div>
              <CardContent className="p-8 space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between text-muted-foreground font-medium">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground font-medium">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground font-medium">
                    <span>Delivery Fee</span>
                    <span>$0.00</span>
                  </div>
                </div>
                <Separator />
                <div className="flex justify-between text-3xl font-serif font-bold">
                  <span>Total</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>
                
                <div className="bg-accent-gold/10 p-4 rounded-2xl flex items-center space-x-3 text-accent-gold border border-accent-gold/20">
                  <Award className="w-6 h-6" />
                  <div className="text-sm">
                    <p className="font-bold">You'll earn {Math.floor(subtotal * 10)} points</p>
                    <p className="opacity-80">on this delicious order.</p>
                  </div>
                </div>

                <Button className="w-full h-16 rounded-full text-xl font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-transform" disabled={!location}>
                  Place Order
                </Button>
                
                <p className="text-center text-[10px] text-muted-foreground leading-tight px-4">
                  By placing your order, you agree to Chick-fil-A’s Terms of Service and Privacy Policy. All prices are in USD.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
