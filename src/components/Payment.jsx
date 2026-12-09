import React, { useState } from 'react'
import axios from 'axios'

// The server works out the amount, items and customer details from the
// logged-in user's saved cart. grandTotal here is only for display.
const Payment = ({ grandTotal, checkoutAddress }) => {
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState('');

  const API_URL = import.meta.env.VITE_API_URL;

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!checkoutAddress?._id) {
      setError('Please select a delivery address.');
      return;
    }

    setPaying(true);
    setError('');
    try {
      const res = await axios.post(
        `${API_URL}/api/payment/order`,
        { addressId: checkoutAddress._id },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      if (res.data?.success === true) {
        window.location.href = res.data.data.instrumentResponse.redirectInfo.url;
        return;
      }
      setError('Payment could not be started. Please try again.');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Payment could not be started. Please try again.');
    }
    setPaying(false);
  }

  return (
    <div className="max-w-sm mx-auto border shadow-xl rounded-2xl p-6">
      <h2 className="text-xl font-semibold mb-2">Complete Payment</h2>
      <p className="text-gray-500 mb-4">
        Pay securely using UPI / Card / NetBanking
      </p>

      <div className="flex justify-between mb-4">
        <span>Total Amount</span>
        <span className="font-bold">₹{grandTotal}</span>
      </div>

      {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

      <button
        onClick={handlePayment}
        disabled={paying}
        className="w-full !bg-green-600 !hover:bg-green-700 text-white py-2 rounded-lg transition disabled:opacity-60"
      >
        {paying ? 'Redirecting…' : 'Pay Now'}
      </button>
    </div>
  );
};

export default Payment;
