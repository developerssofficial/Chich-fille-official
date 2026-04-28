import { LOCATIONS } from '@/types';
import { useStore } from '@/store/useStore';
import { useState } from 'react';
import { MapPin, Phone, Clock, Search, Navigation, Info, ChevronRight, Check } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function Locations() {
  const { setLocation, location: selectedLocation } = useStore();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLocations = LOCATIONS.filter(loc => 
    loc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    loc.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-cream/30">
      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white rounded-3xl p-8 shadow-sm space-y-6">
              <h1 className="text-3xl font-serif font-bold">Find a Restaurant</h1>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input 
                  placeholder="Enter zip code or city" 
                  className="pl-12 h-14 rounded-full border-2 focus-visible:ring-primary"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button className="w-full h-14 rounded-full font-bold text-lg">
                <Navigation className="w-5 h-5 mr-2" /> Use My Location
              </Button>
            </div>

            <div className="space-y-4">
              <p className="text-muted-foreground font-medium px-4">
                {filteredLocations.length} locations near you
              </p>
              <div className="space-y-4 max-h-[60vh] overflow-y-auto px-1 pr-2 custom-scrollbar">
                {filteredLocations.map((loc) => (
                  <div 
                    key={loc.id}
                    onClick={() => setLocation(loc)}
                    className={`bg-white rounded-3xl p-6 cursor-pointer transition-all duration-300 border-2 ${
                      selectedLocation?.id === loc.id ? 'border-primary shadow-lg scale-[1.02]' : 'border-transparent hover:border-primary/20 shadow-sm'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-xl">{loc.name}</h3>
                        <p className="text-primary font-bold text-sm tracking-wide uppercase mt-1">{loc.distance}</p>
                      </div>
                      {selectedLocation?.id === loc.id && (
                        <div className="bg-primary text-white p-1 rounded-full">
                          <Check className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                    <div className="space-y-3 text-muted-foreground text-sm">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 flex-shrink-0" />
                        <span>{loc.address}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 flex-shrink-0" />
                        <span>{loc.hours}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 flex-shrink-0" />
                        <span>{loc.phone}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-6">
                      {loc.features.map(f => (
                        <Badge key={f} variant="secondary" className="bg-muted text-charcoal font-medium">
                          {f}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Map Preview */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div className="flex-grow bg-white rounded-[2.5rem] shadow-sm relative overflow-hidden min-h-[400px] border">
              {/* Mock Map Background */}
              <div className="absolute inset-0 bg-blue-50 opacity-20 bg-[radial-gradient(#e5e7eb_2px,transparent_2px)] [background-size:20px_20px]" />
              
              {/* Selected Location Bubble */}
              {selectedLocation ? (
                <div className="absolute inset-0 flex items-center justify-center p-8">
                   <div className="animate-bounce">
                    <MapPin className="w-16 h-16 text-primary fill-primary/20" />
                   </div>
                   <div className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-white p-8 rounded-3xl shadow-2xl border border-primary/10 max-w-sm w-full animate-in fade-in slide-in-from-bottom-5">
                      <h2 className="text-2xl font-serif font-bold mb-4">{selectedLocation.name}</h2>
                      <div className="space-y-4 mb-8">
                        <div className="flex items-center space-x-3 text-muted-foreground">
                          <Clock className="w-5 h-5 text-primary" />
                          <span>Open Today: <span className="font-bold text-charcoal">{selectedLocation.hours}</span></span>
                        </div>
                        <div className="flex items-center space-x-3 text-muted-foreground">
                          <Navigation className="w-5 h-5 text-primary" />
                          <span>Distance: <span className="font-bold text-charcoal">{selectedLocation.distance}</span></span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <Button className="rounded-full font-bold">Pick Up Here</Button>
                        <Button variant="outline" className="rounded-full font-bold border-2">Get Directions</Button>
                      </div>
                   </div>
                </div>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12">
                  <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <MapPin className="w-12 h-12 text-primary" />
                  </div>
                  <h2 className="text-3xl font-serif font-bold mb-4">Select a location to see details</h2>
                  <p className="text-muted-foreground max-w-md">Browse the list or search for a restaurant near you to start your order or see local offers.</p>
                </div>
              )}
            </div>

            {/* Local Features Promo */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-primary p-8 rounded-[2rem] text-white space-y-4">
                <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-md">Featured Program</Badge>
                <h3 className="text-2xl font-bold">Mobile Pickup & Curbside</h3>
                <p className="text-white/80">Order ahead on the app and we'll bring it right to your car at participating locations.</p>
                <Button className="bg-white text-primary hover:bg-cream rounded-full font-bold">Learn More</Button>
              </div>
              <div className="bg-charcoal p-8 rounded-[2rem] text-white space-y-4">
                <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-md">Local Event</Badge>
                <h3 className="text-2xl font-bold">Family Nights are Back!</h3>
                <p className="text-white/80">Join us every Tuesday for themed family activities and kids' meal specials. Check your local restaurant.</p>
                <Button className="bg-white text-charcoal hover:bg-cream rounded-full font-bold">View Local Schedule</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
