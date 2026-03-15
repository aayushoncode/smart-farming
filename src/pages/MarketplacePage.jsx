import React, { useState } from 'react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { Card, CardContent, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Search, ShoppingCart, Heart, Star, Plus, Minus, Trash2, CheckCircle } from 'lucide-react';

const CATEGORIES = ['All', 'Pesticides', 'Fertilizers', 'Seeds', 'Tools', 'Irrigation'];

export function MarketplacePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  const { cartItems, addToCart, removeFromCart, updateQuantity, isCartOpen, setIsCartOpen, cartTotal, clearCart } = useCart();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
  };

  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.brand.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCheckout = () => {
    setTimeout(() => {
      setCheckoutSuccess(true);
      clearCart();
    }, 1500);
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
    setCheckoutSuccess(false);
    setIsCartOpen(false);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 relative">
      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${isCartOpen ? 'lg:pr-80' : ''}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold font-poppins text-primary-green">Agricultural Marketplace</h1>
            <p className="text-gray-500 font-inter mt-1">High-quality supplies for your farming needs.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <Input 
                placeholder="Search products..." 
                className="pl-9 w-full sm:w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon" onClick={() => setIsCartOpen(!isCartOpen)} className="relative lg:hidden">
              <ShoppingCart className="h-5 w-5" />
              {cartItems.length > 0 && <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary-green text-[10px] text-white">{cartItems.length}</span>}
            </Button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex w-full overflow-x-auto gap-2 pb-4 mb-4 scrollbar-hide">
          {CATEGORIES.map(cat => (
             <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors flex-shrink-0
                  ${activeCategory === cat ? 'bg-earth-brown text-white shadow-sm' : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'}`}
             >
               {cat}
             </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <Card key={product.id} className="flex flex-col border-none shadow-sm hover:shadow-md transition-shadow group relative bg-white">
              <button 
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 hover:bg-white shadow-sm transition-colors text-gray-400 hover:text-red-500"
              >
                <Heart className={`h-5 w-5 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
              </button>
              
              <div 
                className="relative h-48 w-full cursor-pointer overflow-hidden p-4 flex items-center justify-center"
                onClick={() => setSelectedProduct(product)}
              >
                <img src={product.image} alt={product.name} className="h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105" />
              </div>
              
              <CardContent className="flex-1 p-4 border-t border-gray-50">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">{product.brand}</p>
                <h3 
                  className="text-lg font-bold font-poppins text-earth-brown mb-1 cursor-pointer hover:underline line-clamp-1"
                  onClick={() => setSelectedProduct(product)}
                >
                  {product.name}
                </h3>
                
                <div className="flex items-center gap-1 mb-3">
                  <Star className="h-4 w-4 fill-accent-yellow text-accent-yellow" />
                  <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                  <span className="text-xs text-gray-400">({product.reviewCount})</span>
                </div>
                
                <p className="text-2xl font-bold text-primary-green">${product.price.toFixed(2)}</p>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button 
                  className="w-full flex items-center justify-center gap-2 font-bold"
                  onClick={() => addToCart(product)}
                >
                  <ShoppingCart className="h-4 w-4" /> Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No products found for your search.</p>
          </div>
        )}
      </div>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 lg:static lg:bg-transparent lg:z-auto lg:w-80 lg:shrink-0 lg:fixed lg:right-0 lg:top-16 lg:bottom-0 lg:border-l lg:border-gray-200 lg:bg-white shadow-xl lg:shadow-none animate-in slide-in-from-right duration-300">
          <div className="w-80 h-full bg-white flex flex-col pt-16 lg:pt-0">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white">
              <h2 className="text-xl font-bold font-poppins text-earth-brown flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" /> Your Cart
              </h2>
              <Button variant="ghost" size="sm" onClick={() => setIsCartOpen(false)} className="lg:hidden">Close</Button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 gap-4">
                  <ShoppingCart className="h-12 w-12 text-gray-200" />
                  <p>Your cart is empty</p>
                </div>
              ) : (
                cartItems.map(item => (
                  <div key={item.id} className="flex gap-3 border-b border-gray-100 pb-4 last:border-0 relative">
                    <img src={item.image} alt={item.name} className="h-16 w-16 rounded-md object-cover border border-gray-100" />
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-earth-brown line-clamp-1 pr-6">{item.name}</h4>
                      <p className="text-primary-green font-bold">${item.price.toFixed(2)}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center border border-gray-200 rounded-md bg-gray-50">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 hover:bg-gray-200 rounded-l-md"><Minus className="w-3 h-3" /></button>
                          <span className="w-6 text-center text-xs font-semibold">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:bg-gray-200 rounded-r-md"><Plus className="w-3 h-3" /></button>
                        </div>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="absolute top-0 right-0 text-gray-400 hover:text-red-500">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
            
            {cartItems.length > 0 && (
              <div className="p-4 border-t border-gray-100 bg-gray-50 space-y-4">
                <div className="flex justify-between items-center font-bold text-lg text-earth-brown">
                  <span>Total</span>
                  <span className="text-primary-green">${cartTotal.toFixed(2)}</span>
                </div>
                <Button className="w-full text-lg h-12" onClick={() => setIsCheckoutOpen(true)}>Proceed to Checkout</Button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Product Detail Modal */}
      <Modal isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)} title={selectedProduct?.name}>
        {selectedProduct && (
          <div className="flex flex-col gap-6">
            <div className="flex justify-center bg-gray-50 rounded-xl p-4">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="h-48 object-contain" />
            </div>
            <div>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="text-sm font-semibold text-gray-500 uppercase">{selectedProduct.brand}</p>
                  <p className="text-sm text-gray-400">Category: {selectedProduct.category}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-accent-yellow text-accent-yellow" />
                  <span className="font-bold">{selectedProduct.rating}</span>
                </div>
              </div>
              <p className="text-3xl font-bold font-poppins text-primary-green mb-4">${selectedProduct.price.toFixed(2)}</p>
              <h4 className="font-semibold text-earth-brown mb-2">Description</h4>
              <p className="text-gray-600 font-inter mb-6">{selectedProduct.description}</p>
              
              <Button 
                className="w-full h-12 text-lg font-bold" 
                onClick={() => {
                  addToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
              >
                Add to Cart
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Checkout Modal */}
      <Modal isOpen={isCheckoutOpen} onClose={() => closeCheckout()} title={checkoutSuccess ? 'Order Confirmed!' : 'Checkout Summary'}>
        {checkoutSuccess ? (
          <div className="flex flex-col items-center justify-center p-6 text-center">
            <CheckCircle className="w-16 h-16 text-primary-green mb-4" />
            <h3 className="text-2xl font-bold font-poppins text-earth-brown mb-2">Thank you!</h3>
            <p className="text-gray-600 mb-6">Your order has been successfully placed. We'll send you an email with the delivery details soon.</p>
            <Button onClick={closeCheckout}>Continue Shopping</Button>
          </div>
        ) : (
          <div className="space-y-6">
            <p className="text-gray-600">Review your order details below before proceeding with payment.</p>
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <div className="space-y-2 mb-4">
                {cartItems.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">{item.quantity}x {item.name}</span>
                    <span className="font-semibold text-earth-brown">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between font-bold text-lg">
                <span>Total to Pay</span>
                <span className="text-primary-green">${cartTotal.toFixed(2)}</span>
              </div>
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); handleCheckout(); }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-earth-brown">Delivery Address</label>
                <Input required placeholder="123 Farm Road, County" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-earth-brown">Payment Method</label>
                <select className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-green">
                  <option>Credit Card ending in 4242</option>
                  <option>Net Banking via FarmPay</option>
                  <option>Cash on Delivery</option>
                </select>
              </div>
              <Button type="submit" variant="primary" className="w-full h-12 text-lg mt-4">Confirm and Pay</Button>
            </form>
          </div>
        )}
      </Modal>

    </div>
  );
}
