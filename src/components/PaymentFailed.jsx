import { Link, useSearchParams } from 'react-router-dom';

// The backend redirects here after PhonePe reports that a payment did not
// complete. The cart is left untouched, so the user can retry from /cart.
const MESSAGES = {
  failed: {
    title: 'Payment failed',
    body: 'Your payment did not go through and no money was taken. Your cart is still saved, so you can try again.',
  },
  pending: {
    title: 'Payment is still processing',
    body: 'We have not received confirmation from the bank yet. If money was deducted, the order will be confirmed automatically or the amount refunded by your bank.',
  },
  error: {
    title: 'We could not confirm your payment',
    body: 'Something went wrong while checking the payment status. If money was deducted, it will be refunded by your bank. Your cart is still saved.',
  },
};

const PaymentFailed = () => {
  const [params] = useSearchParams();
  const status = MESSAGES[params.get('status')] ? params.get('status') : 'failed';
  const txnId = params.get('txnId');
  const { title, body } = MESSAGES[status];

  return (
    <div className="w-full min-h-[60vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full border shadow-xl rounded-2xl p-8 text-center">
        <div
          className={`mx-auto mb-4 w-14 h-14 rounded-full flex items-center justify-center text-3xl font-bold text-white ${
            status === 'pending' ? 'bg-[orange]' : 'bg-red-600'
          }`}
          aria-hidden="true"
        >
          {status === 'pending' ? '…' : '!'}
        </div>

        <h1 className="text-2xl font-semibold text-[#273a6e] mb-2">{title}</h1>
        <p className="text-gray-600 mb-4">{body}</p>

        {txnId && (
          <p className="text-sm text-gray-400 mb-6 break-all">Transaction ID: {txnId}</p>
        )}

        <div className="flex gap-3 justify-center">
          <Link
            to="/cart"
            className="!bg-green-600 hover:!bg-green-700 !text-white px-5 py-2 rounded-lg font-semibold"
          >
            Back to cart
          </Link>
          <Link
            to="/"
            className="border border-gray-300 !text-gray-700 px-5 py-2 rounded-lg font-semibold"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PaymentFailed;
