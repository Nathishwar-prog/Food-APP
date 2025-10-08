
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { selectCartItems, selectCartTotalPrice, clearCart } from '../store/cartSlice';
import Spinner from '../components/Spinner';

const CheckoutPage: React.FC = () => {
    const cartItems = useAppSelector(selectCartItems);
    const subtotal = useAppSelector(selectCartTotalPrice);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);
    
    const shippingFee = subtotal > 0 ? 5.99 : 0;
    const tax = subtotal * 0.08;
    const total = subtotal + shippingFee + tax;

    useEffect(() => {
        // Redirect to cart if it's empty and we are not in the processing state
        if (cartItems.length === 0 && !isProcessing) {
            navigate('/cart');
        }
    }, [cartItems, navigate, isProcessing]);

    const handlePayment = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsProcessing(true);
        // Simulate payment processing
        setTimeout(() => {
            alert('Payment successful! Thank you for your order.');
            dispatch(clearCart());
            navigate('/');
        }, 2000);
    };

    if (cartItems.length === 0 && !isProcessing) {
        return null; // Render nothing while redirecting
    }

    return (
        <div className="bg-white shadow-lg rounded-lg p-4 sm:p-6 lg:p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Checkout</h1>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

                {/* Payment Form */}
                <div className="lg:col-span-3">
                    <form onSubmit={handlePayment}>
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-xl font-semibold text-gray-800 mb-4">Shipping Information</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
                                        <input type="text" id="fullName" name="fullName" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500" />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                                        <input type="email" id="email" name="email" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500" />
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label htmlFor="address" className="block text-sm font-medium text-gray-700">Street Address</label>
                                        <input type="text" id="address" name="address" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500" />
                                    </div>
                                    <div>
                                        <label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label>
                                        <input type="text" id="city" name="city" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500" />
                                    </div>
                                    <div>
                                        <label htmlFor="zip" className="block text-sm font-medium text-gray-700">ZIP / Postal Code</label>
                                        <input type="text" id="zip" name="zip" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500" />
                                    </div>
                                </div>
                            </div>

                             <div>
                                <h2 className="text-xl font-semibold text-gray-800 mb-4">Payment Details</h2>
                                <div className="space-y-4">
                                    <div>
                                        <label htmlFor="card-number" className="block text-sm font-medium text-gray-700">Card Number</label>
                                        <input type="text" id="card-number" name="card-number" placeholder="•••• •••• •••• ••••" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                         <div>
                                            <label htmlFor="expiry-date" className="block text-sm font-medium text-gray-700">Expiry Date</label>
                                            <input type="text" id="expiry-date" name="expiry-date" placeholder="MM / YY" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500" />
                                        </div>
                                        <div>
                                            <label htmlFor="cvc" className="block text-sm font-medium text-gray-700">CVC</label>
                                            <input type="text" id="cvc" name="cvc" placeholder="•••" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8">
                            <button type="submit" disabled={isProcessing} className="w-full bg-orange-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-600 transition-colors duration-300 text-lg flex items-center justify-center disabled:bg-gray-400">
                                {isProcessing ? <Spinner /> : `Pay $${total.toFixed(2)}`}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-2">
                    <div className="bg-gray-50 p-6 rounded-lg shadow-sm sticky top-28">
                        <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Your Order</h2>
                        <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                          {cartItems.map(item => (
                            <div key={item.id} className="flex justify-between items-center">
                              <div className="flex items-center space-x-3">
                                <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-md"/>
                                <div>
                                  <p className="font-semibold">{item.name}</p>
                                  <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                                </div>
                              </div>
                              <p>${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                          ))}
                        </div>
                        <div className="mt-4 pt-4 border-t space-y-2">
                            <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                            <div className="flex justify-between"><span>Shipping</span><span>${shippingFee.toFixed(2)}</span></div>
                            <div className="flex justify-between text-gray-600"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
                        </div>
                        <div className="flex justify-between font-bold text-xl mt-4 pt-4 border-t">
                            <span>Total</span>
                            <span className="text-orange-600">${total.toFixed(2)}</span>
                        </div>
                        <Link to="/cart" className="mt-4 text-sm text-center block text-orange-600 hover:underline">Edit Cart</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
