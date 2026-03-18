import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartDrawer = () => {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQty, totalPrice } = useCart();

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-dark/60 z-[60] transition-opacity duration-300 ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsCartOpen(false)}
      ></div>

      {/* Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-[70] shadow-2xl transform transition-transform duration-300 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-primary text-white">
            <div className="flex items-center space-x-2">
              <ShoppingBag size={24} />
              <h2 className="text-2xl font-display uppercase tracking-widest">YOUR ORDER</h2>
            </div>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center text-gray-300">
                  <ShoppingBag size={48} />
                </div>
                <h3 className="text-xl font-display text-dark">YOUR CART IS EMPTY</h3>
                <p className="text-gray-medium font-body text-sm">Add some crispy chicken to your order!</p>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="btn-primary py-2 px-6"
                >
                  START ORDERING
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="flex items-start space-x-4 border-b border-gray-50 pb-6 group">
                  <div className="w-20 h-20 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-body font-bold text-dark text-sm mb-1">{item.name}</h4>
                    <span className="text-primary font-display text-lg">{item.price.toFixed(2)} TL</span>
                    
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center space-x-3 bg-gray-100 rounded-full px-3 py-1">
                        <button 
                          onClick={() => updateQty(item.id, item.quantity - 1)}
                          className="text-gray-medium hover:text-primary"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="text-dark font-body font-bold text-sm w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQty(item.id, item.quantity + 1)}
                          className="text-gray-medium hover:text-primary"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-200 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-gray-100 bg-gray-50">
              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-medium font-body font-bold">Total Amount</span>
                <span className="text-primary font-display text-3xl">{totalPrice.toFixed(2)} TL</span>
              </div>
              <button className="w-full bg-primary text-white font-display text-xl py-4 rounded-xl hover:bg-secondary transition-all shadow-xl active:scale-95">
                PROCEED TO CHECKOUT
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartDrawer;
