import React, { useState, useMemo } from "react";
import { ShoppingBag, X, Plus, Minus, User, Package, Check, ChevronRight, Store, Search, Star } from "lucide-react";

const PRODUCTS = [
  { id: 1, name: "Wireless Earbuds Pro", price: 59, category: "Audio", img: "🎧", stock: 18, blurb: "Noise-cancelling, 24h battery", rating: 4.5, reviews: 328 },
  { id: 2, name: "Mechanical Keyboard RGB", price: 89, category: "Accessories", img: "⌨️", stock: 10, blurb: "Hot-swappable switches, RGB lighting", rating: 4.7, reviews: 156 },
  { id: 3, name: "Leather Backpack", price: 74, category: "Bags", img: "🎒", stock: 6, blurb: "Water-resistant, 15\" laptop sleeve", rating: 4.3, reviews: 89 },
  { id: 4, name: "Smart Watch Series 5", price: 129, category: "Wearables", img: "⌚", stock: 14, blurb: "Heart-rate + sleep tracking, GPS", rating: 4.6, reviews: 412 },
  { id: 5, name: "LED Desk Lamp", price: 32, category: "Home", img: "💡", stock: 25, blurb: "Adjustable warmth, USB-C, Touch control", rating: 4.4, reviews: 201 },
  { id: 6, name: "Insulated Travel Mug", price: 18, category: "Home", img: "🧋", stock: 40, blurb: "Keeps drinks hot 12 hours, leak-proof", rating: 4.2, reviews: 167 },
  { id: 7, name: "Wireless Mouse Pro", price: 45, category: "Accessories", img: "🖱️", stock: 22, blurb: "Precision tracking, 8-month battery", rating: 4.5, reviews: 234 },
  { id: 8, name: "USB-C Hub 7-in-1", price: 39, category: "Tech", img: "🔌", stock: 35, blurb: "7-in-1 multiport adapter, Ultra-fast", rating: 4.4, reviews: 178 },
  { id: 9, name: "Phone Stand Aluminum", price: 15, category: "Accessories", img: "📱", stock: 50, blurb: "Adjustable, aluminum alloy, foldable", rating: 4.3, reviews: 95 },
  { id: 10, name: "Portable SSD 1TB", price: 149, category: "Storage", img: "💾", stock: 8, blurb: "1TB, super-fast transfers, compact", rating: 4.8, reviews: 523 },
  { id: 11, name: "Screen Protector Pack", price: 12, category: "Protection", img: "🛡️", stock: 75, blurb: "Tempered glass, easy install, pack of 3", rating: 4.2, reviews: 143 },
  { id: 12, name: "Bluetooth Speaker Waterproof", price: 65, category: "Audio", img: "🔊", stock: 19, blurb: "Waterproof, 360° sound, 20h battery", rating: 4.6, reviews: 289 },
  { id: 13, name: "Webcam HD 1080p", price: 55, category: "Tech", img: "📹", stock: 12, blurb: "1080p, auto-focus, mic included", rating: 4.5, reviews: 167 },
  { id: 14, name: "Bamboo Desk Organizer", price: 28, category: "Home", img: "📦", stock: 31, blurb: "Bamboo, minimalist design, eco-friendly", rating: 4.3, reviews: 112 },
  { id: 15, name: "Cable Management Kit Pro", price: 22, category: "Accessories", img: "🧵", stock: 45, blurb: "5 clips + 2m velcro straps", rating: 4.4, reviews: 78 },
  { id: 16, name: "Wireless Charger 10W", price: 42, category: "Tech", img: "⚡", stock: 27, blurb: "Fast 10W charging, sleek design, Qi", rating: 4.5, reviews: 201 },
  { id: 17, name: "USB-C Cable 2M", price: 12, category: "Accessories", img: "🔗", stock: 100, blurb: "Fast charging, durable nylon braided", rating: 4.4, reviews: 456 },
  { id: 18, name: "Laptop Stand Adjustable", price: 35, category: "Home", img: "🖥️", stock: 19, blurb: "Adjustable height, aluminum, portable", rating: 4.6, reviews: 234 },
  { id: 19, name: "Wireless Charger Pad", price: 25, category: "Tech", img: "📲", stock: 42, blurb: "Fast charging pad, non-slip surface", rating: 4.3, reviews: 189 },
  { id: 20, name: "Mouse Pad XXL", price: 18, category: "Accessories", img: "🖱️", stock: 56, blurb: "XXL size, non-slip, RGB edge lighting", rating: 4.5, reviews: 267 },
  { id: 21, name: "Desk Lamp with USB", price: 38, category: "Home", img: "💡", stock: 23, blurb: "LED, USB charging port, touch dimmer", rating: 4.4, reviews: 145 },
  { id: 22, name: "Phone Case Protective", price: 16, category: "Protection", img: "📱", stock: 88, blurb: "Heavy-duty protection, slim design", rating: 4.3, reviews: 312 },
  { id: 23, name: "Earphone Case", price: 9, category: "Accessories", img: "🎧", stock: 120, blurb: "Protective case, silicone, shock-proof", rating: 4.2, reviews: 98 },
  { id: 24, name: "Type-C Hub Adapter", price: 28, category: "Tech", img: "🔌", stock: 41, blurb: "USB 3.0, HDMI, SD card reader", rating: 4.5, reviews: 203 },
  { id: 25, name: "Mechanical Pen Stylus", price: 24, category: "Accessories", img: "✏️", stock: 67, blurb: "Precision tip, aluminum body", rating: 4.4, reviews: 134 },
  { id: 26, name: "Laptop Sleeve 15 inch", price: 22, category: "Bags", img: "🎒", stock: 34, blurb: "Neoprene, protective padding", rating: 4.3, reviews: 178 },
  { id: 27, name: "Keyboard Wrist Rest", price: 19, category: "Accessories", img: "🖐️", stock: 45, blurb: "Memory foam, ergonomic design", rating: 4.4, reviews: 156 },
  { id: 28, name: "Monitor Stand Riser", price: 31, category: "Home", img: "🖥️", stock: 28, blurb: "Metal construction, storage drawer", rating: 4.5, reviews: 189 },
  { id: 29, name: "USB Hub 4 Port", price: 15, category: "Tech", img: "🔌", stock: 63, blurb: "4 port USB 3.0, fast data transfer", rating: 4.3, reviews: 267 },
  { id: 30, name: "Phone Ring Holder", price: 8, category: "Accessories", img: "💍", stock: 150, blurb: "Metal ring, magnetic, universal fit", rating: 4.2, reviews: 534 },
  { id: 31, name: "Screen Cleaning Kit", price: 11, category: "Protection", img: "🧹", stock: 89, blurb: "Microfiber cloth, cleaning spray", rating: 4.3, reviews: 145 },
  { id: 32, name: "Portable Phone Charger", price: 48, category: "Tech", img: "🔋", stock: 32, blurb: "20000mAh, fast charging, compact", rating: 4.6, reviews: 412 },
  { id: 33, name: "Keyboard Cover Silicone", price: 14, category: "Protection", img: "⌨️", stock: 76, blurb: "Waterproof, ultra-thin, universal fit", rating: 4.2, reviews: 201 },
  { id: 34, name: "Desk Organizer Drawer", price: 26, category: "Home", img: "📦", stock: 41, blurb: "Wooden, 5 compartments", rating: 4.4, reviews: 167 },
  { id: 35, name: "Webcam Privacy Shutter", price: 7, category: "Protection", img: "📹", stock: 200, blurb: "Sliding shutter, adhesive design", rating: 4.1, reviews: 289 },
  { id: 36, name: "USB Lightning Cable", price: 13, category: "Accessories", img: "🔗", stock: 95, blurb: "MFi certified, fast charging", rating: 4.3, reviews: 378 },
  { id: 37, name: "Desk Pad Mat", price: 20, category: "Home", img: "📄", stock: 47, blurb: "Large desk mat, water-resistant", rating: 4.4, reviews: 234 },
  { id: 38, name: "Mini Phone Tripod", price: 16, category: "Accessories", img: "📱", stock: 62, blurb: "Compact, adjustable, phone holder", rating: 4.3, reviews: 178 },
  { id: 39, name: "Screen Protector Glass", price: 10, category: "Protection", img: "🛡️", stock: 140, blurb: "9H hardness, easy application", rating: 4.2, reviews: 312 },
  { id: 40, name: "Wireless Mouse Pad", price: 44, category: "Accessories", img: "🖱️", stock: 19, blurb: "Wireless charging mouse pad", rating: 4.6, reviews: 198 },
  { id: 41, name: "Laptop Backpack", price: 65, category: "Bags", img: "🎒", stock: 15, blurb: "Water-resistant, 17\" capacity, USB port", rating: 4.5, reviews: 267 },
  { id: 42, name: "Desk Fan Mini", price: 21, category: "Home", img: "🌀", stock: 53, blurb: "Portable, USB powered, quiet", rating: 4.3, reviews: 145 },
  { id: 43, name: "Phone Holder Car", price: 14, category: "Accessories", img: "🚗", stock: 78, blurb: "Vent mount, 360° rotation", rating: 4.4, reviews: 289 },
  { id: 44, name: "USB Type-C Splitter", price: 19, category: "Tech", img: "🔌", stock: 51, blurb: "Dual USB-C ports, charging data sync", rating: 4.2, reviews: 123 },
  { id: 45, name: "Earbuds Case Leather", price: 12, category: "Accessories", img: "🎧", stock: 92, blurb: "Leather case, shock-proof", rating: 4.3, reviews: 201 },
  { id: 46, name: "Desk Lamp LED Flexible", price: 27, category: "Home", img: "💡", stock: 36, blurb: "Flexible neck, eye-protection", rating: 4.4, reviews: 178 },
  { id: 47, name: "Phone Lens Protector", price: 9, category: "Protection", img: "📷", stock: 110, blurb: "Camera lens protection ring", rating: 4.2, reviews: 267 },
  { id: 48, name: "Keyboard Mechanical Switch", price: 8, category: "Accessories", img: "⌨️", stock: 145, blurb: "Single switch replacement", rating: 4.1, reviews: 89 },
  { id: 49, name: "Monitor Light Bar", price: 71, category: "Home", img: "💡", stock: 11, blurb: "Screen light, USB powered, auto-dimming", rating: 4.7, reviews: 423 },
  { id: 50, name: "Gaming Mouse Pad XXL", price: 33, category: "Home", img: "🖱️", stock: 27, blurb: "XXL mousepad, LED RGB, anti-slip", rating: 4.5, reviews: 345 },
  { id: 51, name: "USB-C Docking Station", price: 85, category: "Tech", img: "🔌", stock: 13, blurb: "Multi-port dock, 4K display support", rating: 4.6, reviews: 278 },
  { id: 52, name: "Phone Tempered Glass", price: 11, category: "Protection", img: "🛡️", stock: 125, blurb: "Full coverage tempered glass", rating: 4.3, reviews: 456 },
];


const ORDER_STAGES = ["Placed", "Packed", "Shipped", "Delivered"];

export default function GeneralStore() {
  const [view, setView] = useState("shop"); // shop | cart | login | orders
  const [cart, setCart] = useState({}); // id -> qty
  const [user, setUser] = useState(null);
  const [loginForm, setLoginForm] = useState({ name: "", email: "" });
  const [orders, setOrders] = useState([]);
  const [toast, setToast] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState(200);

  const categories = ["All", ...new Set(PRODUCTS.map(p => p.category))];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.blurb.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCategory = selectedCategory === "All" || p.category === selectedCategory;
      const matchPrice = p.price <= priceRange;
      return matchSearch && matchCategory && matchPrice;
    });
  }, [searchQuery, selectedCategory, priceRange]);

  const addToCart = (id) => {
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
    const p = PRODUCTS.find((p) => p.id === id);
    showToast(`${p.name} added to cart`);
  };

  const changeQty = (id, delta) => {
    setCart((c) => {
      const next = { ...c, [id]: Math.max(0, (c[id] || 0) + delta) };
      if (next[id] === 0) delete next[id];
      return next;
    });
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 1800);
  };

  const cartItems = Object.entries(cart).map(([id, qty]) => ({
    ...PRODUCTS.find((p) => p.id === Number(id)),
    qty,
  }));
  const cartTotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!loginForm.name || !loginForm.email) return;
    setUser(loginForm);
    setView("shop");
    showToast(`Welcome, ${loginForm.name}`);
  };

  const checkout = () => {
    if (!user) {
      setView("login");
      showToast("Sign in to check out");
      return;
    }
    const newOrder = {
      id: "ORD" + Math.floor(1000 + Math.random() * 9000),
      items: cartItems,
      total: cartTotal,
      stage: 0,
      date: new Date().toLocaleDateString(),
    };
    setOrders((o) => [newOrder, ...o]);
    setCart({});
    setView("orders");
    showToast("Order placed!");
  };

  return (
    <div className="min-h-screen bg-white text-[#0f1419]">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-gradient-to-r from-[#131921] to-[#1a2638] text-white px-6 py-3 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <button onClick={() => setView("shop")} className="flex items-center gap-2 font-bold text-2xl hover:opacity-90 transition-opacity">
            <Store size={28} className="text-[#ff9900]" />
            <span className="tracking-tight">Everstock</span>
          </button>
          
          <div className="flex-1 max-w-md hidden sm:block">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#888]" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-transparent outline-none text-[#0f1419] text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => setView(user ? "orders" : "login")} className="flex items-center gap-1 text-xs hover:text-[#ff9900] transition-colors whitespace-nowrap">
              <User size={18} />
              <span>{user ? `Hi, ${user.name.split(" ")[0]}` : "Sign in"}</span>
            </button>
            <button onClick={() => setView("cart")} className="relative hover:opacity-90 transition-opacity">
              <ShoppingBag size={24} className="text-[#ff9900]" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#ff9900] text-[#131921] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Toast */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-30 bg-[#131921] text-white px-6 py-3 rounded-lg text-sm shadow-xl flex items-center gap-2 border border-[#ff9900]/30">
          <Check size={16} className="text-[#ff9900]" /> {toast}
        </div>
      )}

      {/* SHOP VIEW */}
      {view === "shop" && (
        <main className="bg-[#f5f5f5] min-h-screen pb-10">
          {/* Search Bar */}
          <div className="sticky top-16 z-10 bg-white border-b border-[#e0e0e0] px-6 py-4 shadow-sm">
            <div className="max-w-6xl mx-auto flex items-center gap-3">
              <div className="flex-1 relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#888]" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#d5d5d5] outline-none focus:border-[#ff9900] focus:ring-2 focus:ring-[#ff9900]/20 text-sm"
                />
              </div>
              <button 
                onClick={() => setSearchQuery("")}
                className="px-6 py-2.5 bg-[#ff9900] text-white font-semibold rounded-full hover:bg-[#ff7700] transition-colors text-sm"
              >
                Search
              </button>
            </div>
          </div>

          <div className="px-6 py-6 max-w-6xl mx-auto flex gap-6">
            {/* Sidebar Filters */}
            <aside className="w-64 flex-shrink-0">
              <div className="bg-white rounded-lg shadow-sm p-5 sticky top-32">
                <h3 className="font-bold text-lg mb-4">Filters</h3>
                
                {/* Category Filter */}
                <div className="mb-6 pb-6 border-b border-[#e0e0e0]">
                  <h4 className="font-semibold text-sm mb-3">Category</h4>
                  <div className="space-y-2">
                    {categories.map(cat => (
                      <label key={cat} className="flex items-center gap-2 cursor-pointer hover:bg-[#f9f9f9] p-2 rounded">
                        <input
                          type="radio"
                          name="category"
                          checked={selectedCategory === cat}
                          onChange={() => setSelectedCategory(cat)}
                          className="w-4 h-4 cursor-pointer accent-[#ff9900]"
                        />
                        <span className="text-sm text-[#333]">{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range Filter */}
                <div>
                  <h4 className="font-semibold text-sm mb-3">Price Range</h4>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="200"
                      value={priceRange}
                      onChange={(e) => setPriceRange(Number(e.target.value))}
                      className="w-full accent-[#ff9900]"
                    />
                    <div className="text-sm text-[#666]">Up to ${priceRange}</div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold text-[#333]">
                  {filteredProducts.length} products found
                </h2>
              </div>
              
              {filteredProducts.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-lg">
                  <p className="text-[#666]">No products found matching your filters.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredProducts.map((p) => (
                    <div 
                      key={p.id} 
                      className="bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer border border-[#e0e0e0] hover:border-[#ff9900]"
                    >
                      {/* Product Image Area */}
                      <div className="bg-[#f9f9f9] aspect-square flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300 overflow-hidden">
                        {p.img}
                      </div>
                      
                      {/* Product Info */}
                      <div className="p-3">
                        <div className="text-xs text-[#888] mb-1 uppercase tracking-wide font-semibold">{p.category}</div>
                        <h3 className="text-sm font-semibold text-[#0f1419] mb-1 line-clamp-2 group-hover:text-[#ff9900] transition-colors">
                          {p.name}
                        </h3>
                        
                        {/* Rating */}
                        <div className="flex items-center gap-1 mb-2">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                size={12}
                                className={i < Math.floor(p.rating) ? "fill-[#ffa724] text-[#ffa724]" : "text-[#ccc]"}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-[#666]">({p.reviews})</span>
                        </div>

                        {/* Price */}
                        <div className="mb-2">
                          <div className="text-lg font-bold text-[#0f1419]">
                            ${p.price}
                          </div>
                          <div className="text-xs text-[#666]">Free delivery</div>
                        </div>

                        {/* Stock Status */}
                        <div className={`text-xs font-semibold mb-3 ${p.stock > 10 ? "text-[#067d62]" : "text-[#cc0000]"}`}>
                          {p.stock > 10 ? "In Stock" : `Only ${p.stock} left`}
                        </div>

                        {/* Add to Cart Button */}
                        <button
                          onClick={() => addToCart(p.id)}
                          className="w-full bg-[#ff9900] hover:bg-[#ff7700] text-white font-semibold py-2 rounded-lg transition-colors text-sm active:scale-95"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      )}

      {/* CART VIEW */}
      {view === "cart" && (
        <main className="bg-[#f5f5f5] min-h-screen pb-10">
          <div className="max-w-6xl mx-auto px-6 py-6">
            <button onClick={() => setView("shop")} className="text-[#0066c0] font-semibold mb-6 hover:text-[#c45500] transition-colors text-sm">
              ← Continue shopping
            </button>
            <h1 className="text-2xl font-bold text-[#0f1419] mb-6">Shopping Cart</h1>
            
            {cartItems.length === 0 ? (
              <div className="bg-white rounded-lg p-8 text-center">
                <ShoppingBag size={48} className="mx-auto text-[#ccc] mb-4" />
                <p className="text-[#666] text-sm">Your cart is empty</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Cart Items */}
                <div className="lg:col-span-2">
                  <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                    <div className="border-b border-[#e0e0e0] p-4">
                      <h2 className="font-semibold text-[#0f1419]">Your items ({cartCount})</h2>
                    </div>
                    <div className="divide-y divide-[#e0e0e0]">
                      {cartItems.map((i) => (
                        <div key={i.id} className="p-4 flex gap-4 hover:bg-[#f9f9f9] transition-colors">
                          <div className="text-4xl">{i.img}</div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-[#0f1419] text-sm">{i.name}</h3>
                            <p className="text-xs text-[#666] mt-1">{i.blurb}</p>
                            <div className="text-lg font-bold text-[#c60] mt-2">${i.price}</div>
                          </div>
                          <div className="flex items-center gap-1 bg-[#f9f9f9] rounded">
                            <button onClick={() => changeQty(i.id, -1)} className="w-8 h-8 flex items-center justify-center hover:bg-[#e0e0e0]"><Minus size={14} /></button>
                            <span className="w-8 text-center font-semibold text-sm">{i.qty}</span>
                            <button onClick={() => changeQty(i.id, 1)} className="w-8 h-8 flex items-center justify-center hover:bg-[#e0e0e0]"><Plus size={14} /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Checkout Summary */}
                <div className="h-fit">
                  <div className="bg-white rounded-lg shadow-sm p-5">
                    <div className="border-b border-[#e0e0e0] pb-4 mb-4">
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-[#666]">Subtotal ({cartCount} items):</span>
                        <span className="font-semibold text-[#0f1419]">${cartTotal}</span>
                      </div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-[#666]">Shipping:</span>
                        <span className="text-[#067d62] font-semibold text-sm">FREE</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-[#666]">Tax:</span>
                        <span className="text-sm text-[#666]">TBD</span>
                      </div>
                    </div>
                    <div className="flex justify-between mb-6 text-lg">
                      <span className="font-bold text-[#0f1419]">Order Total:</span>
                      <span className="text-[#c60] font-bold">${cartTotal}</span>
                    </div>
                    <button
                      onClick={checkout}
                      className="w-full bg-[#ff9900] hover:bg-[#ff7700] text-white font-bold py-3 rounded-lg transition-colors active:scale-95"
                    >
                      Proceed to Checkout
                    </button>
                    <button
                      onClick={() => setView("shop")}
                      className="w-full mt-2 bg-[#e7e7e7] hover:bg-[#ddd] text-[#0f1419] font-semibold py-2 rounded-lg transition-colors"
                    >
                      Continue Shopping
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      )}

      {/* LOGIN VIEW */}
      {view === "login" && (
        <main className="bg-[#f5f5f5] min-h-screen flex items-center justify-center py-10">
          <div className="w-full max-w-sm">
            <div className="bg-white rounded-lg shadow-sm p-6 border border-[#e0e0e0]">
              <button onClick={() => setView("shop")} className="text-[#0066c0] font-semibold mb-4 hover:text-[#c45500] transition-colors text-sm">
                ← Back
              </button>
              <h1 className="text-2xl font-bold text-[#0f1419] mb-1">Sign in</h1>
              <p className="text-xs text-[#666] mb-4">Enter your details to proceed with checkout</p>
              
              <form onSubmit={handleLogin} className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-[#0f1419] block mb-1">Name</label>
                  <input
                    placeholder="Full name"
                    value={loginForm.name}
                    onChange={(e) => setLoginForm({ ...loginForm, name: e.target.value })}
                    className="w-full px-3 py-2 border border-[#d5d5d5] rounded outline-none focus:border-[#ff9900] focus:ring-2 focus:ring-[#ff9900]/20 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#0f1419] block mb-1">Email</label>
                  <input
                    placeholder="your@email.com"
                    type="email"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                    className="w-full px-3 py-2 border border-[#d5d5d5] rounded outline-none focus:border-[#ff9900] focus:ring-2 focus:ring-[#ff9900]/20 text-sm"
                  />
                </div>
                <button type="submit" className="w-full bg-[#ff9900] hover:bg-[#ff7700] text-white font-bold py-2.5 rounded mt-4 transition-colors text-sm">
                  Continue
                </button>
              </form>
            </div>
          </div>
        </main>
      )}

      {/* ORDERS VIEW */}
      {view === "orders" && (
        <main className="bg-[#f5f5f5] min-h-screen pb-10">
          <div className="max-w-4xl mx-auto px-6 py-6">
            <button onClick={() => setView("shop")} className="text-[#0066c0] font-semibold mb-6 hover:text-[#c45500] transition-colors text-sm">
              ← Continue shopping
            </button>
            <h1 className="text-2xl font-bold text-[#0f1419] flex items-center gap-2 mb-6">
              <Package size={24} className="text-[#ff9900]" /> Your Orders
            </h1>
            
            {!user ? (
              <div className="bg-white rounded-lg p-8 text-center">
                <User size={48} className="mx-auto text-[#ccc] mb-4" />
                <p className="text-[#666] text-sm">Sign in to view your orders</p>
              </div>
            ) : orders.length === 0 ? (
              <div className="bg-white rounded-lg p-8 text-center">
                <Package size={48} className="mx-auto text-[#ccc] mb-4" />
                <p className="text-[#666] text-sm">You haven't placed any orders yet</p>
              </div>
            ) : (
              <div className="space-y-5">
                {orders.map((o) => (
                  <div key={o.id} className="bg-white rounded-lg shadow-sm border border-[#e0e0e0] p-5 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4 pb-4 border-b border-[#e0e0e0]">
                      <div>
                        <div className="text-sm font-bold text-[#0066c0]">Order {o.id}</div>
                        <div className="text-xs text-[#666] mt-1">Ordered: {o.date}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-[#c60]">${o.total}</div>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="mb-4 pb-4 border-b border-[#e0e0e0]">
                      <h4 className="font-semibold text-sm text-[#0f1419] mb-2">Items in this order:</h4>
                      <div className="space-y-2">
                        {o.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between text-sm">
                            <span className="text-[#666]">{item.img} {item.name} × {item.qty}</span>
                            <span className="text-[#0f1419] font-semibold">${item.price * item.qty}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Order Progress */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-sm text-[#0f1419] mb-3">Delivery Progress</h4>
                      <div className="flex items-center">
                        {ORDER_STAGES.map((s, idx) => (
                          <React.Fragment key={s}>
                            <div className="flex flex-col items-center flex-1">
                              <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold transition-all ${idx <= o.stage ? "bg-[#ff9900] text-white shadow-md" : "bg-[#e0e0e0] text-[#666]"}`}>
                                {idx <= o.stage ? <Check size={14} /> : idx + 1}
                              </div>
                              <span className="text-[9px] mt-1.5 text-[#0f1419] font-semibold text-center">{s}</span>
                            </div>
                            {idx < ORDER_STAGES.length - 1 && (
                              <div className={`h-1.5 flex-1 -mt-6 rounded-full transition-all ${idx < o.stage ? "bg-[#ff9900]" : "bg-[#e0e0e0]"}`} />
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>

                    {o.stage < 3 && (
                      <button
                        onClick={() =>
                          setOrders((os) =>
                            os.map((ord) => (ord.id === o.id ? { ...ord, stage: Math.min(3, ord.stage + 1) } : ord))
                          )
                        }
                        className="text-xs text-[#0066c0] font-bold hover:text-[#c45500] transition-colors underline"
                      >
                        Simulate next stage →
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      )}
    </div>
  );
}
