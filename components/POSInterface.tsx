
import React, { useState } from 'react';
import { Product, SaleItem } from '../types';
import { MOCK_PRODUCTS } from '../constants.tsx';
import { Search, Plus, Minus, Trash2, CreditCard, ShoppingBag, ReceiptText } from 'lucide-react';

const POSInterface = () => {
  const [cart, setCart] = useState<SaleItem[]>([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Fashion' | 'Cosmetics'>('All');

  const filteredProducts = MOCK_PRODUCTS.filter(p => 
    (activeCategory === 'All' || p.category === activeCategory) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()))
  );

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item => 
          item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { productId: product.id, name: product.name, price: product.price, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.productId === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = total * 0.15; // 15% VAT example

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-12rem)] animate-in slide-in-from-right duration-500">
      {/* Product Selection Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by product name or SKU..." 
              className="w-full pl-10 pr-4 py-3 bg-slate-100 border-none rounded-lg focus:ring-2 focus:ring-gold outline-none text-slate-700"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex space-x-2">
            {['All', 'Fashion', 'Cosmetics'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as any)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  activeCategory === cat ? 'bg-charcoal text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 pb-4">
          {filteredProducts.map((product) => (
            <button
              key={product.id}
              onClick={() => addToCart(product)}
              className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm hover:border-gold hover:shadow-md transition-all group flex flex-col text-left"
            >
              <div className="aspect-square rounded-lg bg-slate-100 mb-3 overflow-hidden relative">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute top-2 right-2 bg-charcoal/80 text-white text-[10px] px-2 py-1 rounded-full uppercase tracking-widest font-bold backdrop-blur-sm">
                  {product.category}
                </div>
              </div>
              <h5 className="font-bold text-slate-800 text-sm line-clamp-2 min-h-[2.5rem]">{product.name}</h5>
              <div className="mt-auto flex justify-between items-center pt-2">
                <span className="text-gold font-bold text-lg">${product.price}</span>
                <span className="text-slate-400 text-[10px] font-medium tracking-tight">Stock: {product.stock}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Cart Sidebar */}
      <div className="w-full lg:w-96 flex flex-col bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-gold" />
            <h4 className="font-bold text-slate-800">Current Cart</h4>
          </div>
          <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold">
            {cart.length} items
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-50 space-y-4">
              <ShoppingBag className="w-16 h-16 stroke-1" />
              <p className="text-sm font-medium">Cart is currently empty</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.productId} className="flex items-center space-x-3 bg-slate-50 p-3 rounded-xl">
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-800 text-sm truncate">{item.name}</p>
                  <p className="text-gold text-sm font-semibold">${item.price}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button onClick={() => updateQuantity(item.productId, -1)} className="p-1 hover:bg-slate-200 rounded">
                    <Minus className="w-4 h-4 text-slate-600" />
                  </button>
                  <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.productId, 1)} className="p-1 hover:bg-slate-200 rounded">
                    <Plus className="w-4 h-4 text-slate-600" />
                  </button>
                </div>
                <button onClick={() => removeFromCart(item.productId)} className="text-slate-400 hover:text-rose-500 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-200 space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-slate-500 text-sm">
              <span>Subtotal</span>
              <span className="font-medium">${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-500 text-sm">
              <span>Tax (15%)</span>
              <span className="font-medium">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-800 text-xl font-bold pt-2 border-t border-slate-200">
              <span>Total</span>
              <span className="text-gold">${(total + tax).toFixed(2)}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
             <button className="flex items-center justify-center space-x-2 py-3 px-4 bg-slate-200 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-300 transition-colors">
                <ReceiptText className="w-4 h-4" />
                <span>Quote</span>
             </button>
             <button 
              disabled={cart.length === 0}
              className="flex items-center justify-center space-x-2 py-3 px-4 bg-charcoal text-white rounded-xl font-bold text-sm hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
             >
                <CreditCard className="w-4 h-4 text-gold" />
                <span>Checkout</span>
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default POSInterface;
