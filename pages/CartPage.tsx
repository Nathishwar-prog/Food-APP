
import React from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { selectCartItems, selectCartTotalPrice, incrementQuantity, decrementQuantity, removeItem, clearCart } from '../store/cartSlice';

const CartPage: React.FC = () => {
  const cartItems = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartTotalPrice);
  const dispatch = useAppDispatch();

  const shippingFee = subtotal > 0 ? 5.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingFee + tax;

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-20">
        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-24 w-24 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <h1 className="mt-4 text-3xl font-bold text-gray-900">Your cart is empty</h1>
        <p className="mt-2 text-gray-600">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/" className="mt-6 inline-block bg-orange-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-600 transition-colors duration-300">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-lg rounded-lg p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Your Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map(item => (
            <div key={item.id} className="flex flex-col sm:flex-row items-center justify-between p-4 border rounded-lg shadow-sm">
              <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-md" />
                <div>
                  <h2 className="font-semibold text-lg text-gray-800">{item.name}</h2>
                  <p className="text-gray-600">${item.price.toFixed(2)}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border rounded-md">
                  <button onClick={() => dispatch(decrementQuantity(item.id))} className="px-3 py-1 text-gray-600 hover:bg-gray-100" aria-label={`Decrease quantity of ${item.name}`}>-</button>
                  <span className="px-4 py-1" aria-label={`Current quantity ${item.quantity}`}>{item.quantity}</span>
                  <button onClick={() => dispatch(incrementQuantity(item.id))} className="px-3 py-1 text-gray-600 hover:bg-gray-100" aria-label={`Increase quantity of ${item.name}`}>+</button>
                </div>
                <p className="font-semibold w-24 text-right">${(item.price * item.quantity).toFixed(2)}</p>
                <button onClick={() => dispatch(removeItem(item.id))} className="text-red-500 hover:text-red-700" aria-label={`Remove ${item.name} from cart`}>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 p-6 rounded-lg shadow-sm sticky top-28">
            <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Order Summary</h2>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>${shippingFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex justify-between font-bold text-xl mt-4 pt-4 border-t">
              <span>Total</span>
              <span className="text-orange-600">${total.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="mt-6 w-full text-center block bg-green-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-600 transition-colors duration-300">
              Proceed to Checkout
            </Link>
            <button onClick={() => dispatch(clearCart())} className="mt-2 w-full text-center text-red-500 font-semibold hover:text-red-700 transition-colors duration-300">
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
