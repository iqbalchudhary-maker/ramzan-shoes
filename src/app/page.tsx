"use client";

import React from "react";

export default function Page() {
  const [showAI, setShowAI] = React.useState(false);
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);

  // Valid image links for the grid
  const shoeData = [
    {
      name: "Classic Sneakers",
      price: "Rs. 3500",
      img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Running Shoes",
      price: "Rs. 4200",
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Leather Boots",
      price: "Rs. 5500",
      img: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Formal Shoes",
      price: "Rs. 4800",
      img: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Casual Loafers",
      price: "Rs. 3000",
      img: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Kids Sneakers",
      price: "Rs. 2500",
      img: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=800&q=80",
    },
    {
  name: "Sports Trainers",
  price: "Rs. 4000",
  // Yeh link naya aur tested hai
  img: "https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&w=800&q=80",
},
    {
      name: "Elegant Heels",
      price: "Rs. 4500",
      img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <main className="font-sans text-gray-800 scroll-smooth">
      {/* Top Notification Bar */}
      <div className="bg-black text-white text-center py-2 text-sm font-semibold tracking-wide">
        🚚 Free Delivery All Over Pakistan
      </div>

      {/* Navbar */}
      <nav className="bg-white shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center py-4">
          <h1 className="text-xl font-bold text-black tracking-tight">RAMZAN <span className="text-blue-600">SHOE DEALER</span></h1>
          <ul className="hidden md:flex space-x-6 font-medium">
            <li><a href="#home" className="hover:text-blue-600 transition">Home</a></li>
            <li><a href="#shop" className="hover:text-blue-600 transition">Shop</a></li>
            <li><a href="#categories" className="hover:text-blue-600 transition">Categories</a></li>
            <li><a href="#about" className="hover:text-blue-600 transition">About</a></li>
            <li><a href="#contact" className="hover:text-blue-600 transition">Contact</a></li>
            <li onClick={() => setShowAI(true)} className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full hover:bg-blue-600 hover:text-white transition cursor-pointer text-sm">AI Help</li>
          </ul>
        </div>
      </nav>


      {/* About Section */}
      <section id="about" className="relative py-24 bg-white overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
          <svg width="100%" height="100%"><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="black" strokeWidth="1"/></pattern><rect width="100%" height="100%" fill="url(#grid)" /></svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            
            {/* Left Side: Story & Vision */}
            <div className="md:w-1/2 space-y-8">
              <div className="space-y-4">
                <h4 className="text-blue-600 font-bold tracking-widest uppercase text-sm">Our Legacy</h4>
                <h3 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
                  Crafting Comfort <br /> 
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                    Since Decades.
                  </span>
                </h3>
              </div>

              <p className="text-gray-600 text-lg leading-relaxed">
                Welcome to <span className="font-bold text-gray-900">Ramzan Shoe Dealer</span>, your premier destination for high-quality footwear in Pakistan. We don't just sell shoes; we provide the foundation for your daily journey. 
              </p>
              
              <p className="text-gray-600 text-lg leading-relaxed">
                From the bustling streets of Faisalabad to doorsteps nationwide, our mission is to deliver <strong>unmatched quality</strong> and <strong>cutting-edge designs</strong> at prices that make luxury accessible to everyone. Every pair is selected with an eye for durability, style, and the perfect fit.
              </p>

              {/* Stats/Features Row */}
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="border-l-4 border-blue-600 pl-4">
                  <h5 className="text-2xl font-black text-gray-900">100%</h5>
                  <p className="text-gray-500 text-sm uppercase font-bold">Original Products</p>
                </div>
                <div className="border-l-4 border-blue-600 pl-4">
                  <h5 className="text-2xl font-black text-gray-900">Nationwide</h5>
                  <p className="text-gray-500 text-sm uppercase font-bold">Fast Delivery</p>
                </div>
              </div>
            </div>

            {/* Right Side: Visual Element */}
            <div className="md:w-1/2 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform md:rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80" 
                  alt="Our Workshop" 
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-8 left-8 text-white">
                  <p className="text-sm font-medium opacity-80 uppercase tracking-widest">Headquarters</p>
                  <p className="text-2xl font-bold">Faisalabad, Pakistan</p>
                </div>
              </div>
              
              {/* Decorative Element */}
              <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-8 rounded-2xl hidden md:block shadow-xl">
                <p className="text-4xl font-black italic">Quality</p>
                <p className="text-sm uppercase tracking-widest font-bold opacity-80">Guaranteed</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section id="home" className="bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/2 space-y-6">
            <h2 className="text-4xl md:text-6xl font-extrabold text-black leading-tight">
              Big Winter Sale <br /> <span className="text-blue-600">on Shoes!</span>
            </h2>
            <p className="text-lg text-gray-600">
              Get up to 50% off on selected footwear. Shop the latest trends now and walk in style.
            </p>
            <a href="#shop" className="bg-blue-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-blue-700 shadow-lg transition inline-block">
              Shop Now
            </a>
          </div>
          <div className="md:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80"
              alt="Premium Running Shoe"
              className="rounded-2xl shadow-2xl transform hover:scale-105 transition duration-500 w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Categories Section */}
<section id="categories" className="max-w-7xl mx-auto px-4 py-20">
  <h3 className="text-3xl font-black mb-12 text-center uppercase tracking-tighter">
    Explore <span className="text-blue-600">Categories</span>
  </h3>
  
  <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
    {[
      { name: "Men", icon: "👨", color: "hover:border-blue-500" },
      { name: "Women", icon: "👩", color: "hover:border-pink-500" },
      { name: "Kids", icon: "🧒", color: "hover:border-yellow-500" },
      { name: "Sports", icon: "🏃", color: "hover:border-green-500" },
      { name: "Formal", icon: "💼", color: "hover:border-purple-500" },
    ].map((cat) => (
      <div
        key={cat.name}
        onClick={() => setSelectedCategory(cat.name)}
        className={`group p-8 rounded-3xl border-2 transition-all duration-300 cursor-pointer transform hover:-translate-y-2 ${
          selectedCategory === cat.name 
            ? 'bg-blue-600 text-white border-blue-600 shadow-xl' 
            : `bg-white border-gray-100 shadow-sm ${cat.color} hover:shadow-lg`
        }`}
      >
        {/* Animated Icon */}
        <div className="text-5xl mb-4 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12">
          {cat.icon}
        </div>
        
        <p className={`font-bold text-lg tracking-wide ${
          selectedCategory === cat.name ? 'text-white' : 'text-gray-700'
        }`}>
          {cat.name}
        </p>

        {/* Chota sa active indicator line */}
        <div className={`h-1 w-8 mx-auto mt-2 rounded-full transition-all ${
          selectedCategory === cat.name ? 'bg-white' : 'bg-transparent group-hover:bg-blue-400'
        }`}></div>
      </div>
    ))}
  </div>

  {/* Selection Detail Box with Animation */}
  {selectedCategory && (
    <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-700 p-1 rounded-3xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-8 rounded-[1.4rem] flex flex-col md:flex-row items-center gap-6">
        <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl animate-bounce">
          ✨
        </div>
        <div>
  <h4 className="font-black text-2xl text-gray-900 mb-1">{selectedCategory} Shoes Collection</h4>
  <p className="text-gray-600 text-lg">
    Discover **unmatched quality** and the **latest designs**, exclusively at 
    <span className="font-bold text-blue-600 ml-1">Ramzan Shoe Dealer</span>. 
    Explore our premium range of {selectedCategory.toLowerCase()} footwear today!
  </p>
</div>
      </div>
    </div>
  )}
</section>

      {/* Featured Shoes Grid */}
      <section id="shop" className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-bold mb-12 text-center uppercase tracking-wider">Featured Shoes</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {shoeData.map((shoe, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition transform hover:-translate-y-2 overflow-hidden group"
              >
                <div className="h-56 w-full overflow-hidden">
                  <img
                    src={shoe.img}
                    alt={shoe.name}
                    className="h-full w-full object-cover group-hover:scale-110 transition duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 space-y-3">
                  <h4 className="font-bold text-lg">{shoe.name}</h4>
                  <p className="text-blue-600 font-extrabold text-xl">{shoe.price}</p>
                  <a
                    href={`https://wa.me/92301063799?text=I'm interested in ${shoe.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-green-600 text-white w-full py-3 rounded-lg font-bold hover:bg-green-700 transition text-center"
                  >
                    Order on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold mb-12 text-center uppercase">Why Choose Us</h3>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition">
            <div className="text-4xl mb-4">⭐</div>
            <h4 className="font-bold text-xl mb-2">High Quality</h4>
            <p className="text-gray-600 text-sm leading-relaxed">We provide premium quality footwear for all occasions with 100% satisfaction.</p>
          </div>
          <div className="p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition">
            <div className="text-4xl mb-4">💰</div>
            <h4 className="font-bold text-xl mb-2">Affordable Prices</h4>
            <p className="text-gray-600 text-sm leading-relaxed">Direct wholesale prices to ensure you get the best value for your money.</p>
          </div>
          <div className="p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition">
            <div className="text-4xl mb-4">🤝</div>
            <h4 className="font-bold text-xl mb-2">Trusted Dealer</h4>
            <p className="text-gray-600 text-sm leading-relaxed">Years of experience serving customers with honesty and reliability.</p>
          </div>
        </div>
      </section>

      {/* Special Offer Banner with Video Background */}
<section className="relative py-24 text-center overflow-hidden">
  {/* Video Background */}
  <div className="absolute inset-0 z-0">
    <video
      autoPlay
      loop
      muted
      playsInline
      className="w-full h-full object-cover"
    >
      <source 
        src="https://assets.mixkit.co/videos/preview/mixkit-running-shoes-in-slow-motion-42610-large.mp4" 
        type="video/mp4" 
      />
      Your browser does not support the video tag.
    </video>
    {/* Dark Overlay so text is visible */}
    <div className="absolute inset-0 bg-blue-900/70 backdrop-blur-[2px]"></div>
  </div>

  <div className="relative z-10 max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-10">
    {/* Left Side: Text Content */}
    <div className="md:w-1/2 text-left space-y-6">
      <div className="inline-block bg-yellow-400 text-black px-4 py-1 rounded-full font-black text-sm uppercase tracking-widest animate-bounce">
        Limited Time Deal
      </div>
      <h3 className="text-5xl md:text-6xl font-black text-white italic uppercase leading-tight">
        MEGA <br /> <span className="text-yellow-400">SALE!</span>
      </h3>
      <p className="text-xl text-gray-100 font-medium">
        Don't miss out! Buy <span className="font-bold border-b-2 border-yellow-400">2 pairs</span> and get 
        <span className="font-bold text-yellow-400"> 1 Casual Pair FREE</span>.
      </p>
      <a
        href="https://wa.me/92301063799?text=I want to avail the Buy 2 Get 1 offer"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 text-white px-10 py-4 rounded-full font-black text-lg hover:bg-green-600 transition shadow-2xl inline-flex items-center gap-3 group"
      >
        <span>GRAB OFFER ON WHATSAPP</span>
        <span className="group-hover:translate-x-2 transition-transform">→</span>
      </a>
    </div>

    {/* Right Side: Offer Image */}
    <div className="md:w-1/2 relative">
      <div className="absolute -inset-4 bg-yellow-400/20 blur-3xl rounded-full"></div>
      <img
        src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
        alt="Special Sale Offer"
        className="relative rounded-3xl shadow-2xl border-4 border-white/20 transform rotate-3 hover:rotate-0 transition-transform duration-500"
      />
      {/* Sale Tag Badge */}
      <div className="absolute -top-6 -right-6 bg-red-600 text-white w-24 h-24 rounded-full flex items-center justify-center font-black text-xl shadow-xl border-4 border-white rotate-12">
        FREE
      </div>
    </div>
  </div>
</section>

     

      

      {/* Contact Section */}
      <section id="contact" className="bg-white py-16 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-8">CONTACT US</h3>
          <div className="space-y-4 mb-8">
            <p className="text-gray-600">📍 Address: Main Bazaar, Faisalabad, Pakistan</p>
            <p className="text-gray-600 font-bold">📞 Phone: +92 301 063799</p>
          </div>
          <a
            href="https://wa.me/92301063799"
            className="inline-flex items-center gap-2 bg-green-600 text-white px-10 py-4 rounded-full font-bold hover:bg-green-700 transition shadow-lg"
          >
            <span>Click to WhatsApp Us</span>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm">
            © {new Date().getFullYear()} Ramzan Shoe Dealer. All rights reserved.
          </p>
          <ul className="flex space-x-8 text-sm uppercase font-bold tracking-widest">
            <li><a href="#home" className="hover:text-white transition">Home</a></li>
            <li><a href="#shop" className="hover:text-white transition">Shop</a></li>
            <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>
      </footer>
    </main>
  );
}