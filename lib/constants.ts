// Payment & Support Constants
export const RAZORPAY_PAYMENT_LINK = 'https://rzp.io/rzp/prXD2hmT';
export const SUPPORT_WHATSAPP_NUMBER = '+918217463518';
export const SUPPORT_WHATSAPP_LINK = 'https://wa.me/918217463518';
export const BRAND_NAME = 'Namma Group Buy';
export const PRODUCT_NAME = 'DM Automation Starter Kit';

// Razorpay Configuration
export const RAZORPAY_AMOUNT = 49900; // ₹499 in paise
export const RAZORPAY_CURRENCY = 'INR';

// Environment variables (fallback to constants if not set)
export const NEXT_PUBLIC_RAZORPAY_LINK = process.env.NEXT_PUBLIC_RAZORPAY_LINK || RAZORPAY_PAYMENT_LINK;
export const NEXT_PUBLIC_SUPPORT_WHATSAPP = process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP || SUPPORT_WHATSAPP_NUMBER;
export const NEXT_PUBLIC_RAZORPAY_KEY = process.env.NEXT_PUBLIC_RAZORPAY_KEY || '';


