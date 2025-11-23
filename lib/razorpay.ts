// Razorpay Checkout Integration
declare global {
  interface Window {
    Razorpay: any;
  }
}

export interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  handler: (response: any) => void;
  prefill?: {
    email?: string;
    contact?: string;
    name?: string;
  };
  theme?: {
    color: string;
  };
  modal?: {
    ondismiss: () => void;
  };
}

export const openCheckout = () => {
  // Check if Razorpay is loaded
  if (typeof window === 'undefined' || !window.Razorpay) {
    alert('Payment gateway is loading. Please try again in a moment.');
    return;
  }

  const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY;
  
  if (!razorpayKey) {
    alert('Payment configuration error. Please contact support.');
    console.error('Razorpay key is not configured');
    return;
  }

  const options: RazorpayOptions = {
    key: razorpayKey,
    amount: 49900, // ₹499 in paise
    currency: 'INR',
    name: 'DM Automation Starter Kit',
    description: 'DM Automation Starter Kit - 50 Templates + Flow Builder',
    handler: function (response: any) {
      // Payment successful
      console.log('Payment successful:', response);
      // Redirect to thank you page
      window.location.href = '/thank-you';
    },
    prefill: {
      email: '',
      contact: '',
      name: '',
    },
    theme: {
      color: '#2563eb', // Blue color matching the site theme
    },
    modal: {
      ondismiss: function () {
        // User closed the modal without payment
        console.log('Payment modal closed');
      },
    },
  };

  try {
    const razorpay = new window.Razorpay(options);
    razorpay.on('payment.failed', function (response: any) {
      // Payment failed
      console.error('Payment failed:', response);
      alert('Payment Failed. Try Again.');
    });
    razorpay.open();
  } catch (error) {
    console.error('Error opening Razorpay checkout:', error);
    alert('Payment Failed. Try Again.');
  }
};

