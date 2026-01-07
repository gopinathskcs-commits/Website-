import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe('your_publishable_key');

const CheckoutButton = ({ items }) => {
  const handleCheckout = async () => {
    const stripe = await stripePromise;
    // Call your backend to create a Checkout Session
    const response = await fetch('/create-checkout-session', { method: 'POST' });
    const session = await response.json();
    await stripe.redirectToCheckout({ sessionId: session.id });
  };

  return <button onClick={handleCheckout}>Checkout Now</button>;
};