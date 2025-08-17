import React, { useState } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Header';
import Hero from './components/Hero';
import CheckoutModal from './components/CheckoutModal';
import Footer from './components/Footer';

function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleBuyClick = (paymentMethod) => {
    setSelectedPaymentMethod(paymentMethod);
    setIsCheckoutOpen(true);
    setShowConfirmation(false);
  };

  const handleCheckoutSubmit = (formData) => {
    // In a real app, you would send this data to your backend
    console.log('Order submitted:', { ...formData, paymentMethod: selectedPaymentMethod });
    setShowConfirmation(true);
    
    // Close modal after 3 seconds
    setTimeout(() => {
      setIsCheckoutOpen(false);
      setShowConfirmation(false);
    }, 3000);
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
    setShowConfirmation(false);
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Hero onBuyClick={handleBuyClick} />
        <Footer />
        
        {isCheckoutOpen && (
          <CheckoutModal
            isOpen={isCheckoutOpen}
            onClose={closeCheckout}
            paymentMethod={selectedPaymentMethod}
            onSubmit={handleCheckoutSubmit}
            showConfirmation={showConfirmation}
          />
        )}
      </div>
    </LanguageProvider>
  );
}

export default App;
