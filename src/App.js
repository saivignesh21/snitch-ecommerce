import React, { useState, useEffect } from 'react';
import { Search, User, ShoppingBag, Menu, X, Heart, ChevronLeft, ChevronRight, Star, TrendingUp, Zap, Package, Filter, SlidersHorizontal, ArrowUp, Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const App = () => {
  const [loading, setLoading] = useState(true);
  const [sideMenuOpen, setSideMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [showNotification, setShowNotification] = useState({ show: false, message: '' });
  const [sortBy, setSortBy] = useState('featured');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 3000]);
  const [selectedRatings, setSelectedRatings] = useState([]);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState(null);
  const [productModal, setProductModal] = useState(null);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show/hide header based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setHeaderVisible(false);
      } else {
        setHeaderVisible(true);
      }
      
      setLastScrollY(currentScrollY);
      setShowScrollTop(currentScrollY > 400);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const categories = ['ALL', 'SALE', 'TRENDING', 'NEW', 'BESTSELLERS', 'SHIRTS', 'T-SHIRTS', 'JEANS', 'TROUSERS', 'JOGGERS', 'SHORTS'];
  
  const heroSlides = [
    { title: 'FIT FOR FESTIVE', subtitle: 'Discover Your Style This Season', bg: 'from-indigo-900 via-purple-900 to-pink-900', image: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=1600&h=600&fit=crop' },
    { title: 'SUMMER ESSENTIALS', subtitle: 'Beat The Heat In Style', bg: 'from-blue-900 via-cyan-900 to-teal-900', image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1600&h=600&fit=crop' },
    { title: 'NEW ARRIVALS', subtitle: 'Fresh Drops Every Week', bg: 'from-orange-900 via-red-900 to-pink-900', image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&h=600&fit=crop' }
  ];

  const allProducts = [
    { id: 1, name: 'Regular Fit Stretch Ribbed Polo T-Shirt', price: 899, originalPrice: 1499, discount: '40% OFF', rating: 4.5, reviews: 234, category: 'T-SHIRTS', tag: 'TRENDING', colors: ['black', 'white', 'navy'], sizes: ['S', 'M', 'L', 'XL'], image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=600&fit=crop' },
    { id: 2, name: 'Slim Fit Cotton Oxford Shirt', price: 1299, originalPrice: 2199, discount: '41% OFF', rating: 4.7, reviews: 189, category: 'SHIRTS', tag: 'BESTSELLER', colors: ['blue', 'white', 'pink'], sizes: ['M', 'L', 'XL', 'XXL'], image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&h=600&fit=crop' },
    { id: 3, name: 'Classic Denim Jeans', price: 1599, originalPrice: 2499, discount: '36% OFF', rating: 4.6, reviews: 312, category: 'JEANS', tag: 'NEW', colors: ['blue', 'black'], sizes: ['30', '32', '34', '36'], image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=600&fit=crop' },
    { id: 4, name: 'Oversized Graphic T-Shirt', price: 799, originalPrice: 1299, discount: '38% OFF', rating: 4.4, reviews: 156, category: 'T-SHIRTS', tag: 'SALE', colors: ['black', 'white', 'grey'], sizes: ['M', 'L', 'XL'], image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&h=600&fit=crop' },
    { id: 5, name: 'Stretch Fit Chinos', price: 1399, originalPrice: 2099, discount: '33% OFF', rating: 4.8, reviews: 278, category: 'TROUSERS', tag: 'TRENDING', colors: ['beige', 'black', 'navy'], sizes: ['30', '32', '34', '36'], image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&h=600&fit=crop' },
    { id: 6, name: 'Premium Polo Shirt', price: 999, originalPrice: 1699, discount: '41% OFF', rating: 4.5, reviews: 201, category: 'SHIRTS', tag: 'BESTSELLER', colors: ['navy', 'white', 'green'], sizes: ['S', 'M', 'L', 'XL'], image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500&h=600&fit=crop' },
    { id: 7, name: 'Casual Cotton Shorts', price: 699, originalPrice: 1199, discount: '42% OFF', rating: 4.3, reviews: 145, category: 'SHORTS', tag: 'NEW', colors: ['khaki', 'navy', 'grey'], sizes: ['S', 'M', 'L', 'XL'], image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&h=600&fit=crop' },
    { id: 8, name: 'Fitted Dress Shirt', price: 1499, originalPrice: 2399, discount: '38% OFF', rating: 4.9, reviews: 367, category: 'SHIRTS', tag: 'BESTSELLER', colors: ['white', 'blue', 'black'], sizes: ['M', 'L', 'XL', 'XXL'], image: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=500&h=600&fit=crop' },
    { id: 9, name: 'Classic White T-Shirt', price: 599, originalPrice: 999, discount: '40% OFF', rating: 4.6, reviews: 423, category: 'T-SHIRTS', tag: 'BESTSELLER', colors: ['white', 'black'], sizes: ['S', 'M', 'L', 'XL', 'XXL'], image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&h=600&fit=crop' },
    { id: 10, name: 'Slim Fit Black Jeans', price: 1799, originalPrice: 2799, discount: '36% OFF', rating: 4.7, reviews: 289, category: 'JEANS', tag: 'TRENDING', colors: ['black', 'grey'], sizes: ['30', '32', '34', '36'], image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=600&fit=crop' },
    { id: 11, name: 'Linen Casual Shirt', price: 1199, originalPrice: 1999, discount: '40% OFF', rating: 4.5, reviews: 178, category: 'SHIRTS', tag: 'NEW', colors: ['beige', 'white', 'blue'], sizes: ['M', 'L', 'XL'], image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&h=600&fit=crop' },
    { id: 12, name: 'Cargo Joggers', price: 1299, originalPrice: 1899, discount: '32% OFF', rating: 4.4, reviews: 234, category: 'JOGGERS', tag: 'SALE', colors: ['olive', 'black', 'grey'], sizes: ['S', 'M', 'L', 'XL'], image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&h=600&fit=crop' },
    { id: 13, name: 'Striped Polo T-Shirt', price: 949, originalPrice: 1599, discount: '41% OFF', rating: 4.6, reviews: 198, category: 'T-SHIRTS', tag: 'NEW', colors: ['navy', 'grey', 'red'], sizes: ['S', 'M', 'L', 'XL'], image: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500&h=600&fit=crop' },
    { id: 14, name: 'Formal Black Trousers', price: 1599, originalPrice: 2499, discount: '36% OFF', rating: 4.8, reviews: 267, category: 'TROUSERS', tag: 'BESTSELLER', colors: ['black', 'navy'], sizes: ['30', '32', '34', '36', '38'], image: 'https://images.unsplash.com/photo-1594938291221-94f18cbb5660?w=500&h=600&fit=crop' },
    { id: 15, name: 'Denim Jacket', price: 2199, originalPrice: 3499, discount: '37% OFF', rating: 4.9, reviews: 456, category: 'SHIRTS', tag: 'TRENDING', colors: ['blue', 'black'], sizes: ['M', 'L', 'XL', 'XXL'], image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=600&fit=crop' },
    { id: 16, name: 'Athletic Track Joggers', price: 1199, originalPrice: 1799, discount: '33% OFF', rating: 4.5, reviews: 189, category: 'JOGGERS', tag: 'TRENDING', colors: ['black', 'grey', 'navy'], sizes: ['S', 'M', 'L', 'XL'], image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=500&h=600&fit=crop' },
    { id: 17, name: 'V-Neck Basic Tee', price: 649, originalPrice: 1099, discount: '41% OFF', rating: 4.4, reviews: 312, category: 'T-SHIRTS', tag: 'BESTSELLER', colors: ['black', 'white', 'grey', 'navy'], sizes: ['S', 'M', 'L', 'XL', 'XXL'], image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&h=600&fit=crop' },
    { id: 18, name: 'Ripped Slim Jeans', price: 1899, originalPrice: 2899, discount: '34% OFF', rating: 4.7, reviews: 234, category: 'JEANS', tag: 'SALE', colors: ['blue', 'black'], sizes: ['30', '32', '34', '36'], image: 'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=500&h=600&fit=crop' },
    { id: 19, name: 'Printed Short Sleeve Shirt', price: 1399, originalPrice: 2199, discount: '36% OFF', rating: 4.5, reviews: 178, category: 'SHIRTS', tag: 'NEW', colors: ['multicolor', 'blue', 'black'], sizes: ['M', 'L', 'XL'], image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500&h=600&fit=crop' },
    { id: 20, name: 'Beach Shorts', price: 799, originalPrice: 1299, discount: '38% OFF', rating: 4.3, reviews: 156, category: 'SHORTS', tag: 'SALE', colors: ['blue', 'red', 'green'], sizes: ['S', 'M', 'L', 'XL'], image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500&h=600&fit=crop' },
    { id: 21, name: 'Henley Long Sleeve', price: 1099, originalPrice: 1799, discount: '39% OFF', rating: 4.6, reviews: 223, category: 'T-SHIRTS', tag: 'TRENDING', colors: ['grey', 'navy', 'burgundy'], sizes: ['M', 'L', 'XL', 'XXL'], image: 'https://images.unsplash.com/photo-1564859228273-274232fdb516?w=500&h=600&fit=crop' },
    { id: 22, name: 'Straight Fit Khaki Chinos', price: 1499, originalPrice: 2299, discount: '35% OFF', rating: 4.7, reviews: 289, category: 'TROUSERS', tag: 'BESTSELLER', colors: ['khaki', 'olive', 'brown'], sizes: ['30', '32', '34', '36', '38'], image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=500&h=600&fit=crop' },
    { id: 23, name: 'Hooded Sweatshirt', price: 1799, originalPrice: 2799, discount: '36% OFF', rating: 4.8, reviews: 412, category: 'SHIRTS', tag: 'BESTSELLER', colors: ['black', 'grey', 'navy'], sizes: ['S', 'M', 'L', 'XL', 'XXL'], image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=600&fit=crop' },
    { id: 24, name: 'Cargo Shorts', price: 899, originalPrice: 1499, discount: '40% OFF', rating: 4.4, reviews: 167, category: 'SHORTS', tag: 'NEW', colors: ['olive', 'black', 'khaki'], sizes: ['S', 'M', 'L', 'XL'], image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&h=600&fit=crop' },
  ];

  let filteredProducts = activeCategory === 'ALL' 
    ? allProducts 
    : activeCategory === 'SALE'
    ? allProducts.filter(p => p.tag === 'SALE')
    : activeCategory === 'TRENDING'
    ? allProducts.filter(p => p.tag === 'TRENDING')
    : activeCategory === 'NEW'
    ? allProducts.filter(p => p.tag === 'NEW')
    : activeCategory === 'BESTSELLERS'
    ? allProducts.filter(p => p.tag === 'BESTSELLER')
    : allProducts.filter(p => p.category === activeCategory);

  // Apply search filter
  if (searchQuery) {
    filteredProducts = filteredProducts.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Apply price filter
  filteredProducts = filteredProducts.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

  // Apply rating filter
  if (selectedRatings.length > 0) {
    filteredProducts = filteredProducts.filter(p => selectedRatings.includes(Math.floor(p.rating)));
  }

  // Apply sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch(sortBy) {
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      case 'newest': return b.id - a.id;
      default: return 0;
    }
  });

  const toggleWishlist = (productId) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        showToast('Removed from Wishlist');
        return prev.filter(id => id !== productId);
      } else {
        showToast('Added to Wishlist ❤️');
        return [...prev, productId];
      }
    });
  };

  const addToCart = (product) => {
    setCart(prev => [...prev, product]);
    showToast('Added to Cart 🛍️');
  };

  const showToast = (message) => {
    setShowNotification({ show: true, message });
    setTimeout(() => setShowNotification({ show: false, message: '' }), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-white flex items-center justify-center z-50 animate-fadeIn">
        <div className="text-center">
          <style>{`
            @keyframes breathe {
              0%, 100% { opacity: 1; transform: scale(1); }
              50% { opacity: 0.6; transform: scale(1.1); }
            }
            @keyframes fadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            @keyframes fadeOut {
              from { opacity: 1; }
              to { opacity: 0; }
            }
            .animate-breathe {
              animation: breathe 2s ease-in-out infinite;
            }
            .animate-fadeIn {
              animation: fadeIn 0.5s ease-in;
            }
          `}</style>
          <div className="animate-breathe">
            <svg width="150" height="150" viewBox="0 0 100 100">
              <text x="50" y="70" fontSize="80" fontWeight="bold" fontFamily="Arial, sans-serif" textAnchor="middle" fill="#000">S</text>
            </svg>
          </div>
          <p className="mt-6 text-2xl font-bold tracking-widest animate-pulse">SNITCH</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-slideIn { animation: slideIn 0.3s ease-out; }
        .animate-slideUp { animation: slideUp 0.5s ease-out; }
        .animate-scaleIn { animation: scaleIn 0.3s ease-out; }
        .product-card { transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); }
        .product-card:hover { transform: translateY(-12px); }
        .glass { background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(10px); }
      `}</style>

      {/* Notification Toast */}
      {showNotification.show && (
        <div className="fixed top-24 right-6 bg-black text-white px-6 py-4 rounded-xl shadow-2xl z-50 animate-slideUp flex items-center gap-3">
          <span className="font-medium">{showNotification.message}</span>
        </div>
      )}

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button 
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-black text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-40"
        >
          <ArrowUp size={24} />
        </button>
      )}

      {/* Header */}
      <header className={`sticky top-0 glass border-b border-gray-200 z-40 shadow-sm transition-transform duration-300 ${
        headerVisible ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <div className="flex items-center justify-between px-6 py-4">
          <button onClick={() => setSideMenuOpen(true)} className="hover:scale-110 transition-transform">
            <Menu size={24} />
          </button>
          <div className="text-3xl font-bold tracking-widest hover:scale-105 transition-transform cursor-pointer">SNITCH</div>
          <div className="flex items-center gap-6">
            <button onClick={() => setSearchOpen(!searchOpen)} className="hover:scale-110 transition-transform relative">
              <Search size={22} />
            </button>
            <button onClick={() => setLoginModalOpen(true)} className="hover:scale-110 transition-transform">
              <User size={22} />
            </button>
            <button onClick={() => setCartOpen(true)} className="relative hover:scale-110 transition-transform">
              <ShoppingBag size={22} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold animate-pulse">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>
        
        {/* Search Bar */}
        {searchOpen && (
          <div className="px-6 pb-4 animate-slideUp">
            <div className="relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products..." 
                className="w-full pl-14 pr-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-black transition-colors text-lg"
                autoFocus
              />
            </div>
          </div>
        )}
      </header>

      {/* Side Menu */}
      {sideMenuOpen && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm z-40" onClick={() => setSideMenuOpen(false)} />
          <div className="fixed left-0 top-0 h-full w-80 bg-white z-50 shadow-2xl animate-slideIn overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold">MENU</h2>
                <button onClick={() => setSideMenuOpen(false)} className="hover:rotate-90 transition-transform">
                  <X size={24} />
                </button>
              </div>
              <nav className="space-y-2">
                {categories.map(cat => (
                  <div 
                    key={cat} 
                    onClick={() => {
                      setActiveCategory(cat);
                      setSideMenuOpen(false);
                      window.scrollTo({ top: 800, behavior: 'smooth' });
                    }}
                    className={`text-lg font-medium cursor-pointer transition-all py-3 px-4 rounded-lg ${
                      activeCategory === cat ? 'bg-black text-white' : 'hover:bg-gray-100 hover:translate-x-2'
                    }`}
                  >
                    {cat}
                  </div>
                ))}
              </nav>
              <div className="mt-8 pt-8 border-t border-gray-200 space-y-4">
                <div className="flex items-center gap-3 text-sm text-gray-600 hover:text-black cursor-pointer py-2 hover:translate-x-2 transition-transform">
                  <Package size={18} />
                  <span>Track Order</span>
                </div>
                <div 
                  onClick={() => setSideMenuOpen(false)}
                  className="flex items-center gap-3 text-sm text-gray-600 hover:text-black cursor-pointer py-2 hover:translate-x-2 transition-transform"
                >
                  <Heart size={18} />
                  <span>My Wishlist ({wishlist.length})</span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Login Modal */}
      {loginModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-md z-50 flex items-center justify-center p-4" onClick={() => setLoginModalOpen(false)}>
          <div className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full flex animate-scaleIn shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="w-1/2 bg-gradient-to-br from-gray-900 via-gray-800 to-black p-12 text-white flex flex-col justify-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full -translate-x-32 -translate-y-32 blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full translate-x-48 translate-y-48 blur-3xl"></div>
              </div>
              <div className="relative z-10">
                <h2 className="text-5xl font-bold mb-6">Welcome Back!</h2>
                <p className="text-lg mb-8 opacity-90">Discover the latest trends in men's fashion</p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 bg-white/10 p-3 rounded-xl backdrop-blur-sm">
                    <TrendingUp size={20} />
                    <span>Exclusive member discounts</span>
                  </div>
                  <div className="flex items-center gap-3 bg-white/10 p-3 rounded-xl backdrop-blur-sm">
                    <Zap size={20} />
                    <span>Early access to new collections</span>
                  </div>
                  <div className="flex items-center gap-3 bg-white/10 p-3 rounded-xl backdrop-blur-sm">
                    <Package size={20} />
                    <span>Free shipping on orders above ₹999</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-1/2 p-12">
              <button onClick={() => setLoginModalOpen(false)} className="float-right hover:rotate-90 transition-transform">
                <X size={24} />
              </button>
              <h3 className="text-3xl font-bold mb-8">LOGIN OR SIGNUP</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">Mobile Number</label>
                  <div className="flex">
                    <span className="inline-flex items-center px-4 bg-gray-100 border-2 border-r-0 border-gray-300 rounded-l-xl text-gray-700 font-medium">+91</span>
                    <input type="tel" className="flex-1 border-2 border-gray-300 rounded-r-xl px-4 py-3 focus:outline-none focus:border-black transition-colors" placeholder="Enter mobile number" maxLength="10" />
                  </div>
                </div>
                <button className="w-full bg-black text-white py-4 rounded-xl font-medium hover:bg-gray-800 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg">
                  SEND OTP
                </button>
                <p className="text-xs text-gray-500 text-center">By continuing, you agree to our Terms & Privacy Policy</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Modal */}
      {cartOpen && (
        <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
          <div className="max-w-4xl mx-auto p-6">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold">Shopping Bag ({cart.length})</h2>
              <button onClick={() => setCartOpen(false)} className="hover:rotate-90 transition-transform">
                <X size={28} />
              </button>
            </div>
            
            {cart.length === 0 ? (
              <div className="text-center py-20">
                <ShoppingBag size={100} className="mx-auto mb-6 text-gray-200" />
                <h3 className="text-3xl font-bold mb-4">YOUR BAG IS EMPTY</h3>
                <p className="text-gray-600 mb-8 text-lg">Looks like you haven't added anything yet</p>
                <div className="space-y-4 max-w-md mx-auto">
                  <button onClick={() => setCartOpen(false)} className="w-full px-8 py-4 bg-black text-white rounded-xl font-medium hover:bg-gray-800 transition-all transform hover:scale-[1.02]">
                    START SHOPPING
                  </button>
                  <button className="w-full px-8 py-4 border-2 border-black rounded-xl font-medium hover:bg-gray-50 transition-all transform hover:scale-[1.02]">
                    ADD FROM WISHLIST ({wishlist.length})
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {cart.map((item, index) => (
                  <div key={index} className="flex gap-6 bg-white p-6 rounded-2xl shadow-lg">
                    <img src={item.image} alt={item.name} className="w-32 h-32 object-cover rounded-xl" />
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-2">{item.name}</h3>
                      <p className="text-2xl font-bold mb-2">₹{item.price}</p>
                      <div className="flex gap-2">
                        <button className="px-4 py-2 border-2 border-gray-300 rounded-lg hover:border-black transition-colors">Size: M</button>
                        <button className="px-4 py-2 border-2 border-gray-300 rounded-lg hover:border-black transition-colors">Qty: 1</button>
                      </div>
                    </div>
                    <button 
                      onClick={() => setCart(cart.filter((_, i) => i !== index))}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <X size={24} />
                    </button>
                  </div>
                ))}
                <div className="bg-gray-100 p-6 rounded-2xl">
                  <div className="flex justify-between mb-4">
                    <span className="text-lg">Subtotal:</span>
                    <span className="text-2xl font-bold">₹{cart.reduce((sum, item) => sum + item.price, 0)}</span>
                  </div>
                  <button className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-all transform hover:scale-[1.02]">
                    PROCEED TO CHECKOUT
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Hero Carousel */}
      <section className="relative h-[600px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ${currentSlide === index ? 'opacity-100 z-10 scale-100' : 'opacity-0 z-0 scale-110'}`}
          >
            <div className={`relative h-full bg-gradient-to-r ${slide.bg} flex items-center justify-center text-white overflow-hidden`}>
              <div className="absolute inset-0 opacity-40">
                <img src={slide.image} alt="Hero" className="w-full h-full object-cover" />
              </div>
              <div className="relative z-10 text-center px-4">
                <h1 className="text-8xl font-bold mb-6 tracking-wider">{slide.title}</h1>
                <p className="text-3xl mb-10 font-light">{slide.subtitle}</p>
                <button 
                  onClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })}
                  className="px-12 py-5 bg-white text-black rounded-full font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-2xl"
                >
                  SHOP NOW
                </button>
              </div>
            </div>
          </div>
        ))}
        <button 
          onClick={() => setCurrentSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length)} 
          className="absolute left-8 top-1/2 -translate-y-1/2 glass p-4 rounded-full hover:bg-white transition-all z-20 hover:scale-110 shadow-xl"
        >
          <ChevronLeft size={28} />
        </button>
        <button 
          onClick={() => setCurrentSlide((currentSlide + 1) % heroSlides.length)} 
          className="absolute right-8 top-1/2 -translate-y-1/2 glass p-4 rounded-full hover:bg-white transition-all z-20 hover:scale-110 shadow-xl"
        >
          <ChevronRight size={28} />
        </button>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {heroSlides.map((_, index) => (
            <button 
              key={index} 
              onClick={() => setCurrentSlide(index)} 
              className={`h-3 rounded-full transition-all ${currentSlide === index ? 'w-12 bg-white' : 'w-3 bg-white/50 hover:bg-white/70'}`} 
            />
          ))}
        </div>
      </section>

      {/* Category Filter */}
      <section className={`sticky bg-white border-b border-gray-200 z-30 shadow-sm transition-all duration-300 ${
        headerVisible ? 'top-[73px]' : 'top-0'
      }`}>
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex gap-8 overflow-x-auto flex-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-medium whitespace-nowrap transition-all px-4 py-2 rounded-full ${
                  activeCategory === cat ? 'bg-black text-white' : 'text-gray-500 hover:text-black hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 ml-4">
            <button 
              onClick={() => setFilterOpen(!filterOpen)}
              className="flex items-center gap-2 px-4 py-2 border-2 border-gray-300 rounded-full hover:border-black transition-colors"
            >
              <SlidersHorizontal size={18} />
              <span className="font-medium">Filter</span>
            </button>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border-2 border-gray-300 rounded-full focus:outline-none focus:border-black transition-colors font-medium cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="newest">Newest First</option>
            </select>
          </div>
        </div>
      </section>

      {/* Filter Sidebar */}
      {filterOpen && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm z-40" onClick={() => setFilterOpen(false)} />
          <div className="fixed right-0 top-0 h-full w-96 bg-white z-50 shadow-2xl overflow-y-auto" style={{ animation: 'slideInRight 0.3s ease-out' }}>
            <style>{`
              @keyframes slideInRight {
                from { transform: translateX(100%); }
                to { transform: translateX(0); }
              }
            `}</style>
            <div className="p-6">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold">Filters</h2>
                <button onClick={() => setFilterOpen(false)} className="hover:rotate-90 transition-transform">
                  <X size={24} />
                </button>
              </div>
              
              <div className="space-y-8">
                <div>
                  <h3 className="font-bold mb-4 text-lg">Price Range</h3>
                  <div className="space-y-4">
                    <input 
                      type="range" 
                      min="0" 
                      max="3000" 
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm">
                      <span>₹0</span>
                      <span className="font-bold">₹{priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold mb-4 text-lg">Rating</h3>
                  <div className="space-y-3">
                    {[5, 4, 3, 2, 1].map(rating => (
                      <label key={rating} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg">
                        <input 
                          type="checkbox"
                          checked={selectedRatings.includes(rating)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedRatings([...selectedRatings, rating]);
                            } else {
                              setSelectedRatings(selectedRatings.filter(r => r !== rating));
                            }
                          }}
                          className="w-5 h-5"
                        />
                        <div className="flex items-center gap-1">
                          {[...Array(rating)].map((_, i) => (
                            <Star key={i} size={16} fill="#FFC107" stroke="#FFC107" />
                          ))}
                          <span className="ml-2 text-sm">& up</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setPriceRange([0, 3000]);
                    setSelectedRatings([]);
                  }}
                  className="w-full py-3 border-2 border-black rounded-xl font-medium hover:bg-gray-100 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Product Detail Modal */}
      {productModal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto" onClick={() => setProductModal(null)}>
          <div className="bg-white rounded-3xl overflow-hidden max-w-5xl w-full flex animate-scaleIn shadow-2xl my-8" onClick={e => e.stopPropagation()}>
            <div className="w-1/2 bg-gray-100 p-8">
              <img src={productModal.image} alt={productModal.name} className="w-full h-full object-cover rounded-2xl" />
            </div>
            <div className="w-1/2 p-8 overflow-y-auto max-h-screen">
              <button onClick={() => setProductModal(null)} className="float-right hover:rotate-90 transition-transform">
                <X size={28} />
              </button>
              <div className="mb-4">
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">{productModal.discount}</span>
                <span className="ml-2 bg-black text-white px-3 py-1 rounded-full text-sm font-bold">{productModal.tag}</span>
              </div>
              <h2 className="text-3xl font-bold mb-4">{productModal.name}</h2>
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-1">
                  <Star size={20} fill="#FFC107" stroke="#FFC107" />
                  <span className="text-lg font-bold">{productModal.rating}</span>
                </div>
                <span className="text-gray-500">({productModal.reviews} reviews)</span>
              </div>
              <div className="flex items-center gap-4 mb-8">
                <p className="text-4xl font-bold">₹{productModal.price}</p>
                <p className="text-2xl text-gray-400 line-through">₹{productModal.originalPrice}</p>
              </div>

              <div className="mb-6">
                <h3 className="font-bold mb-3 text-lg">Select Color</h3>
                <div className="flex gap-3">
                  {productModal.colors.map((color, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(color)}
                      className={`w-12 h-12 rounded-full border-4 transition-all ${
                        selectedColor === color ? 'border-black scale-110' : 'border-gray-300 hover:border-gray-400'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="font-bold mb-3 text-lg">Select Size</h3>
                <div className="flex gap-3">
                  {productModal.sizes.map((size, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 rounded-xl font-medium transition-all ${
                        selectedSize === size ? 'bg-black text-white' : 'bg-gray-100 hover:bg-gray-200'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={() => {
                    addToCart({ ...productModal, selectedSize, selectedColor });
                    setProductModal(null);
                  }}
                  className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-all transform hover:scale-[1.02]"
                >
                  ADD TO CART
                </button>
                <button 
                  onClick={() => {
                    toggleWishlist(productModal.id);
                  }}
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2 ${
                    wishlist.includes(productModal.id) 
                      ? 'bg-red-500 text-white' 
                      : 'border-2 border-black hover:bg-gray-100'
                  }`}
                >
                  <Heart size={20} fill={wishlist.includes(productModal.id) ? 'white' : 'none'} />
                  {wishlist.includes(productModal.id) ? 'IN WISHLIST' : 'ADD TO WISHLIST'}
                </button>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="font-bold mb-3">Product Details</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Premium quality fabric</li>
                  <li>• Machine washable</li>
                  <li>• Available in multiple colors</li>
                  <li>• Free shipping on orders above ₹999</li>
                  <li>• Easy 30-day returns</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Products Grid */}
      <section className="px-6 py-12">
        <div className="mb-8 flex justify-between items-center">
          <h2 className="text-3xl font-bold">
            {activeCategory === 'ALL' ? 'All Products' : activeCategory}
            <span className="text-gray-400 text-xl ml-4">({sortedProducts.length} items)</span>
          </h2>
        </div>
        
        {sortedProducts.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag size={100} className="mx-auto mb-6 text-gray-300" />
            <h3 className="text-3xl font-bold text-gray-400 mb-2">No products found</h3>
            <p className="text-gray-500 text-lg">Try adjusting your filters or search</p>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-8">
            {sortedProducts.map(product => (
              <div 
                key={product.id} 
                className="product-card cursor-pointer rounded-2xl overflow-hidden bg-white shadow-lg"
              >
                <div 
                  onClick={() => {
                    setProductModal(product);
                    setSelectedColor(product.colors[0]);
                    setSelectedSize(product.sizes[0]);
                  }}
                  className="relative overflow-hidden rounded-xl mb-4 bg-gray-100 group"
                >
                  <img src={product.image} alt={product.name} className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    {product.discount}
                  </div>
                  <div className="absolute top-3 right-3 bg-black/90 text-white px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm">
                    {product.tag}
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    className={`absolute top-14 right-3 p-3 rounded-full shadow-lg backdrop-blur-sm transition-all transform hover:scale-110 active:scale-95 ${
                      wishlist.includes(product.id) ? 'bg-red-500' : 'bg-white/90 hover:bg-white'
                    }`}
                  >
                    <Heart size={20} fill={wishlist.includes(product.id) ? 'white' : 'none'} stroke={wishlist.includes(product.id) ? 'white' : 'black'} />
                  </button>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6 gap-3">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setProductModal(product);
                        setSelectedColor(product.colors[0]);
                      }}
                      className="bg-white text-black px-8 py-3 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform hover:scale-105 active:scale-95 shadow-xl"
                    >
                      Quick View
                    </button>
                  </div>
                </div>
                <div 
                  onClick={() => {
                    setProductModal(product);
                    setSelectedColor(product.colors[0]);
                    setSelectedSize(product.sizes[0]);
                  }}
                  className="px-4 pb-4"
                >
                  <h3 className="font-bold mb-2 line-clamp-2 hover:text-gray-600 transition-colors text-lg">{product.name}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      <Star size={16} fill="#FFC107" stroke="#FFC107" />
                      <span className="text-sm font-bold">{product.rating}</span>
                    </div>
                    <span className="text-xs text-gray-500">({product.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-3 mb-3">
                    <p className="font-bold text-2xl">₹{product.price}</p>
                    <p className="text-gray-400 line-through text-sm">₹{product.originalPrice}</p>
                  </div>
                  <div className="flex gap-2 mb-2">
                    {product.colors.slice(0, 3).map((color, i) => (
                      <div key={i} className="w-6 h-6 rounded-full border-2 border-gray-300" style={{ backgroundColor: color }}></div>
                    ))}
                  </div>
                  <div className="text-xs text-gray-500">Sizes: {product.sizes.join(', ')}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Newsletter */}
      <section className="bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white py-20 px-6 text-center">
        <h2 className="text-5xl font-bold mb-6">JOIN THE SNITCH CLUB</h2>
        <p className="text-xl mb-10 opacity-90">Get exclusive access to new drops, sales & more</p>
        <div className="flex gap-4 max-w-lg mx-auto">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="flex-1 px-6 py-4 rounded-full text-black focus:outline-none focus:ring-4 focus:ring-white/50 text-lg" 
          />
          <button 
            onClick={() => showToast('Subscribed Successfully! 🎉')}
            className="px-10 py-4 bg-white text-black rounded-full font-bold hover:bg-gray-100 transition-all transform hover:scale-105 active:scale-95 shadow-2xl text-lg"
          >
            SUBSCRIBE
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-12">
          <div>
            <h3 className="text-3xl font-bold mb-6">SNITCH</h3>
            <p className="text-gray-400 mb-6">Redefining men's fashion with style and comfort.</p>
            <div className="flex gap-4">
              <button className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Facebook size={20} />
              </button>
              <button className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Instagram size={20} />
              </button>
              <button className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Twitter size={20} />
              </button>
              <button className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Youtube size={20} />
              </button>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-lg">Shop</h4>
            <div className="space-y-3 text-gray-400">
              <p className="hover:text-white cursor-pointer transition-colors">New Arrivals</p>
              <p className="hover:text-white cursor-pointer transition-colors">Bestsellers</p>
              <p className="hover:text-white cursor-pointer transition-colors">Sale</p>
              <p className="hover:text-white cursor-pointer transition-colors">Gift Cards</p>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-lg">Help</h4>
            <div className="space-y-3 text-gray-400">
              <p className="hover:text-white cursor-pointer transition-colors">Track Order</p>
              <p className="hover:text-white cursor-pointer transition-colors">Returns</p>
              <p className="hover:text-white cursor-pointer transition-colors">Shipping</p>
              <p className="hover:text-white cursor-pointer transition-colors">FAQ</p>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-lg">Contact</h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>+91 1800-123-456</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>support@snitch.co.in</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} />
                <span>Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; 2025 SNITCH. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;