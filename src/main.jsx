
import { StrictMode, lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import {
  createBrowserRouter,
  RouterProvider
} from 'react-router-dom';

import './index.css';

import App from './App';
import Error from './components/Error';
import Shimmer from './components/shimmer';
import PageLoader from './components/PageLoader';

import { Provider } from 'react-redux';
import appStore from './store/appStore';
import { requireAuth } from './utils/authGuard.js';

// Lazy-loaded pages
const About = lazy(() => import('./components/About'));
const Body = lazy(() => import('./components/Body'));
const Cart = lazy(() => import('./components/Cart'));
const Contact = lazy(() => import('./components/Contact'));
const RestaurantMenu = lazy(() => import('./components/RestaurantMenu'));
const Login = lazy(() => import('./components/Login'));
const User = lazy(() => import('./components/User'));
const OrderSummary = lazy(() => import('./components/OrderSummary'));
const PaymentFailed = lazy(() => import('./components/PaymentFailed'));
const Signup = lazy(() => import('./components/Signup'));

const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <Error />,

    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<Shimmer />}>
            <Body />
          </Suspense>
        )
      },
      {
        path: 'about',
        element: (
          <Suspense fallback={<PageLoader />}>
            <About />
          </Suspense>
        )
      },
      {
        path: 'contact',
        element: (
          <Suspense fallback={<PageLoader />}>
            <Contact />
          </Suspense>
        )
      },
      {
        path: 'user',
        element: (
          <Suspense fallback={<PageLoader />}>
            <User />
          </Suspense>
        ),
        loader: requireAuth
      },
      {
        path: 'cart',
        element: (
          <Suspense fallback={<PageLoader />}>
            <Cart />
          </Suspense>
        ),
        loader: requireAuth
      },
      {
        path: 'ordersummary',
        element: (
          <Suspense fallback={<PageLoader />}>
            <OrderSummary />
          </Suspense>
        ),
        loader: requireAuth
      },
      {
        // Backend redirects here when a PhonePe payment fails or is pending.
        path: 'payment-failed',
        element: (
          <Suspense fallback={<PageLoader />}>
            <PaymentFailed />
          </Suspense>
        )
      },
      {
        path: 'restaurant/:resId',
        element: (
          <Suspense fallback={<PageLoader />}>
            <RestaurantMenu />
          </Suspense>
        )
      }
    ]
  },
  {
    path: '/login',
    element: (
      <Suspense fallback={<PageLoader />}>
        <Login />
      </Suspense>
    )
  },
  {
    path: '/signup',
    element: (
      <Suspense fallback={<PageLoader />}>
        <Signup />
      </Suspense>
    )
  }
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={appStore}>
      <RouterProvider router={appRouter} />
    </Provider>
  </StrictMode>
);
