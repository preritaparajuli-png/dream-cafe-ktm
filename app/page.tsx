'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import menuData from '@/data/menuData.json';
import { MenuItem, useCart } from '@/context/CartContext';
import CartDrawer from '@/components/CartDrawer';
import { 
  ShoppingBag, MapPin, Phone, Coffee, Sparkles, Clock, 
  Search, ArrowRight, Award, Navigation, Share2, Globe, 
  MessageSquare, ArrowUpDown 
} from 'lucide-react';

export default function HomePage() {
  const [menu] = useState<MenuItem[]>(menuData as MenuItem[]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOption, setSortOption] = useState<string>('default');
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const { addToCart, cart } = useCart();

  // Background Auto-Slider Images
  const heroImages = [
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=1600&auto=format&fit=crop'
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [heroImages.length]);

  const CAFE_PHONE = "+9779818840832";
  const CAFE_MAP_LINK = "https://maps.google.com/?q=Kathmandu,Nepal";

  const categories = [
    { label: 'All Drinks', value: 'All' },
    { label: 'Coffee ☕', value: 'Coffee' },
    { label: 'Korean Ade 🍹', value: 'Korean Ade' },
    { label: 'Bubble Tea 🧋', value: 'Bubble Tea' },
    { label: 'Non-Coffee Latte 🥛', value: 'Non-Coffee Latte' },
    { label: 'Fresh Juice 🍊', value: 'Fresh Juice' },
    { label: 'Shakes & Frappes 🥤', value: 'Shakes & Frappes' },
    { label: 'Yogurt Smoothie 🍦', value: 'Yogurt Smoothie' },
  ];

  // Filtering + Sorting Logic
  const filteredMenu = menu
    .filter((item) => {
      const matchesCategory =
        activeCategory === 'All' ||
        (item.category && item.category.toLowerCase().includes(activeCategory.toLowerCase()));
      
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.koreanName && item.koreanName.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortOption === 'low-to-high') return a.price - b.price;
      if (sortOption === 'high-to-low') return b.price - a.price;
      return 0; // default
    });

  const featuredItems = menu.slice(0, 3);
  const totalCartCount = cart.reduce((a, b) => a + b.quantity, 0);

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#2C221E] pb-32 font-sans antialiased selection:bg-[#D97706] selection:text-white relative">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-[#EAE3D5] bg-[#FAF7F2]/95 px-4 md:px-8 py-3.5 backdrop-blur-md transition-all">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-full overflow-hidden border-2 border-[#C86D51] shadow-md bg-white">
              <Image 
                src="/logo.png" 
                alt="Dream Cafe Logo" 
                width={44}
                height={44}
                className="object-cover w-full h-full"
                priority
              />
            </div>
            <div>
              <h1 className="text-base md:text-lg font-black tracking-wider text-[#2C221E] uppercase leading-none">
                DREAM CAFE <span className="text-amber-600 text-xs font-semibold ml-1">카페</span>
              </h1>
              <p className="text-[10px] text-[#8C7A6B] font-medium mt-0.5">Kathmandu's Specialty Coffee & Beverages</p>
            </div>
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 rounded-full bg-[#2C221E] px-4 py-2 text-xs font-bold text-amber-50 hover:bg-[#D97706] transition-all shadow-md active:scale-95"
          >
            <ShoppingBag className="h-4 w-4 text-amber-400" />
            <span className="hidden sm:inline">Bag</span>
            {totalCartCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#D97706] text-[10px] font-black text-white">
                {totalCartCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Hero Banner Section */}
      <section className="relative overflow-hidden border-b border-[#EAE3D5] bg-neutral-900 text-[#FDFBF7] h-[220px] sm:h-[320px] md:h-[380px] flex items-end pb-6 px-4 md:px-8">
        <div className="absolute inset-0 z-0">
          {heroImages.map((imgUrl, index) => (
            <div
              key={imgUrl}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentImageIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
              } transition-transform duration-[4000ms]`}
            >
              <Image
                src={imgUrl}
                alt={`Dream Cafe Gallery ${index + 1}`}
                fill
                priority={index === 0}
                className="object-cover object-center"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-3.5 py-1.5 backdrop-blur-md shadow-lg">
            <Clock className="h-3.5 w-3.5 text-amber-400 flex-shrink-0" />
            <span className="text-[11px] sm:text-xs font-bold text-white tracking-wide">
              Crafted Brews & Quick Takeaway • <span className="text-amber-300">Open 8 AM - 10 PM</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5 bg-black/50 border border-white/10 rounded-full px-3 py-1.5 backdrop-blur-md self-end sm:self-auto">
            {heroImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentImageIndex ? 'w-5 bg-amber-400' : 'w-1.5 bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Bestsellers */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 pt-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-xs font-extrabold text-[#D97706] uppercase tracking-wider flex items-center gap-1">
              <Award className="h-4 w-4" /> Bestsellers
            </span>
            <h3 className="text-lg md:text-xl font-black text-[#2C221E]">Most Popular Pickups</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {featuredItems.map((item) => (
            <div
              key={item.id}
              className="group flex items-center gap-3.5 rounded-2xl border border-[#EAE3D5] bg-white p-2.5 md:p-3 shadow-sm hover:shadow-md transition-all"
            >
              <div className="relative h-16 w-16 sm:h-20 sm:w-20 flex-shrink-0 overflow-hidden rounded-xl bg-[#FAF7F2]">
                <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-105 transition duration-300" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-black text-amber-600 uppercase block truncate">{item.koreanName}</span>
                <h4 className="text-xs font-extrabold text-[#2C221E] truncate">{item.name}</h4>
                <p className="text-xs font-black text-[#D97706] mt-0.5">Rs. {item.price}</p>
                <button
                  onClick={() => addToCart(item)}
                  className="mt-1 flex items-center gap-1 text-[11px] font-bold text-[#2C221E] hover:text-[#D97706] transition-all"
                >
                  <span>Quick Add</span> <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filter + Search & Price Sorting Bar */}
      <nav className="sticky top-[65px] z-30 border-y border-[#EAE3D5] bg-[#FAF7F2]/95 backdrop-blur-md py-3 px-4 md:px-8 mt-8">
        <div className="mx-auto max-w-7xl space-y-3">
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 max-w-2xl mx-auto">
            {/* Search Input */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-[#8C7A6B]" />
              <input
                type="text"
                placeholder="Search drink (e.g. Matcha, Iced Latte)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-[#EAE3D5] bg-white py-2 pl-10 pr-4 text-xs font-medium text-[#2C221E] placeholder-[#8C7A6B] focus:border-[#D97706] focus:outline-none transition-all shadow-sm"
              />
            </div>

            {/* Price Sort Dropdown */}
            <div className="relative w-full sm:w-auto flex-shrink-0">
              <div className="flex items-center gap-1.5 rounded-full border border-[#EAE3D5] bg-white px-3.5 py-1.5 text-xs font-bold text-[#2C221E] shadow-sm">
                <ArrowUpDown className="h-3.5 w-3.5 text-[#D97706]" />
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="bg-transparent text-xs font-extrabold focus:outline-none cursor-pointer pr-1"
                >
                  <option value="default">Sort: Default</option>
                  <option value="low-to-high">Price: Low to High</option>
                  <option value="high-to-low">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar justify-start md:justify-center py-1">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                  activeCategory === cat.value
                    ? 'bg-[#2C221E] text-amber-300 shadow-md scale-105'
                    : 'bg-white text-[#6E5E52] border border-[#EAE3D5] hover:border-amber-600 hover:text-[#2C221E]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Menu Grid */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 mt-6">
        {filteredMenu.length === 0 ? (
          <div className="text-center py-16 space-y-3">
            <p className="text-[#8C7A6B] text-sm font-medium">No drinks found matching your search.</p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
                setSortOption('default');
              }}
              className="text-xs font-bold text-[#D97706] underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
            {filteredMenu.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EAE3D5] bg-white p-3 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div>
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#FAF7F2]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    {item.badge && (
                      <span className="absolute left-2 top-2 rounded-full bg-[#2C221E]/90 backdrop-blur-md px-2.5 py-0.5 text-[9px] font-black text-amber-300 shadow-sm">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 space-y-0.5">
                    <span className="text-[9px] sm:text-[10px] font-black tracking-wide text-[#D97706] uppercase block truncate">
                      {item.koreanName}
                    </span>
                    <h3 className="text-xs sm:text-sm font-extrabold text-[#2C221E] leading-snug line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-[#8C7A6B] line-clamp-2 leading-relaxed mt-0.5 hidden sm:block">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-[#F3EBE1] pt-2">
                  <div>
                    <span className="text-[8px] sm:text-[9px] font-bold text-[#8C7A6B] uppercase block">Price</span>
                    <p className="text-xs sm:text-sm font-black text-[#2C221E]">Rs. {item.price}</p>
                  </div>
                  
                  <button
                    onClick={() => addToCart(item)}
                    className="flex items-center gap-1 rounded-xl bg-[#FAF7F2] border border-[#EAE3D5] px-2.5 py-1.5 text-xs font-bold text-[#2C221E] hover:bg-[#2C221E] hover:text-amber-300 hover:border-[#2C221E] transition-all shadow-sm active:scale-95"
                  >
                    <Sparkles className="h-3 w-3 text-[#D97706]" /> 
                    <span>Add</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Modern Dark Footer */}
      <footer className="mt-20 border-t border-[#3E322B] bg-[#1E1715] pt-12 pb-20 px-4 md:px-8 text-[#E6DFD5]">
        <div className="mx-auto max-w-7xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full overflow-hidden border border-amber-500/40 bg-white shadow-lg">
                <Image src="/logo.png" alt="Dream Cafe Logo" width={36} height={36} className="object-cover w-full h-full" />
              </div>
              <div>
                <h4 className="font-black text-base text-white uppercase tracking-wider">DREAM CAFE</h4>
                <p className="text-[10px] text-amber-400 font-bold uppercase tracking-widest">Kathmandu • 카페</p>
              </div>
            </div>
            <p className="text-xs text-[#B5A89B] leading-relaxed">
              Authentic Korean Ades, Specialty Lattes, Fresh Boba & Specialty Coffee Brews crafted in Kathmandu.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <a href={CAFE_MAP_LINK} target="_blank" rel="noopener noreferrer" className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2C221E] border border-amber-500/20 text-amber-400 hover:bg-amber-500 hover:text-black transition-all">
                <Globe className="h-3.5 w-3.5" />
              </a>
              <a href={`https://wa.me/${CAFE_PHONE.replace('+', '')}`} target="_blank" rel="noopener noreferrer" className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2C221E] border border-amber-500/20 text-amber-400 hover:bg-amber-500 hover:text-black transition-all">
                <MessageSquare className="h-3.5 w-3.5" />
              </a>
              <a href={`tel:${CAFE_PHONE}`} className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2C221E] border border-amber-500/20 text-amber-400 hover:bg-amber-500 hover:text-black transition-all">
                <Share2 className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="space-y-2.5">
            <h5 className="text-xs font-black uppercase text-amber-400 tracking-wider">Opening Hours</h5>
            <div className="space-y-2 text-xs text-[#B5A89B]">
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Sunday - Friday</span>
                <span className="font-bold text-white">8:00 AM - 10:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Saturday</span>
                <span className="font-bold text-amber-300">8:00 AM - 11:00 PM</span>
              </div>
              <p className="text-[11px] text-emerald-400 font-medium flex items-center gap-1.5 pt-1">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" /> Express Pickup Ready
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            <h5 className="text-xs font-black uppercase text-amber-400 tracking-wider">Contact & Location</h5>
            <div className="space-y-2 text-xs text-[#B5A89B]">
              <a
                href={CAFE_MAP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:text-amber-300 transition-all group"
              >
                <MapPin className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <span>Main Road, Kathmandu, Nepal</span>
              </a>

              <a href={`tel:${CAFE_PHONE}`} className="flex items-center gap-2 hover:text-amber-300 transition-all group">
                <Phone className="h-4 w-4 text-amber-500 flex-shrink-0" />
                <span>{CAFE_PHONE}</span>
              </a>
            </div>
          </div>

          {/* Interactive Google Map Section */}
          <div className="space-y-2.5">
            <h5 className="text-xs font-black uppercase text-amber-400 tracking-wider">Locate Us</h5>
            <div className="h-28 w-full rounded-xl overflow-hidden border border-amber-500/20 shadow-md relative">
              <iframe
                title="Dream Cafe Kathmandu Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56516.27689228833!2d85.2911132!3d27.7089559!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb198a307baabf%3A0xb5137c1565542422!2sKathmandu%2044600!5e0!3m2!1sen!2snp!4v1700000000000!5m2!1sen!2snp"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                className="grayscale hover:grayscale-0 transition-all duration-500 opacity-80 hover:opacity-100"
              ></iframe>
            </div>
          </div>

        </div>

        <div className="mx-auto max-w-7xl border-t border-white/10 mt-10 pt-4 flex flex-col sm:flex-row justify-between items-center text-[11px] text-[#8C7A6B] gap-2">
          <p>© {new Date().getFullYear()} Dream Cafe Kathmandu. All rights reserved.</p>
          <p className="flex items-center gap-1 font-medium text-[#A8988B]">
            Crafted for Coffee & Beverage Lovers ☕
          </p>
        </div>
        <div className="mt-4 text-center">
          <a 
            href="/admin/pos" 
            target="_blank" 
            className="text-[10px] text-neutral-400 hover:text-amber-600 transition tracking-wider uppercase font-semibold"
          >
            🔒 Staff POS
          </a>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-24 right-4 z-40 flex flex-col gap-2">
        <a
          href={CAFE_MAP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#2C221E] shadow-xl border border-[#EAE3D5] hover:bg-amber-500 hover:text-white transition-all active:scale-90"
          title="Open Location on Google Maps"
        >
          <Navigation className="h-4 w-4 text-[#D97706]" />
        </a>

        <a
          href={`tel:${CAFE_PHONE}`}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2C221E] text-amber-400 shadow-xl border border-amber-500/30 hover:bg-[#D97706] hover:text-white transition-all active:scale-90"
          title="Direct Call Cafe"
        >
          <Phone className="h-4 w-4" />
        </a>
      </div>

      {/* Floating Bottom Cart Bar */}
      {totalCartCount > 0 && (
        <div className="fixed bottom-5 left-1/2 z-40 w-[92%] -translate-x-1/2 max-w-md">
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex w-full items-center justify-between rounded-full bg-[#2C221E] px-5 py-3 text-white shadow-2xl hover:bg-[#D97706] transition-all duration-300 border border-amber-500/20"
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-amber-400" />
              <span className="text-xs font-extrabold">{totalCartCount} Items Selected</span>
            </div>
            <span className="text-xs font-black tracking-wide text-amber-300">View Bag & Checkout →</span>
          </button>
        </div>
      )}

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </main>
  );
}