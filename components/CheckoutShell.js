'use client';

import { useState } from 'react';
import { CheckoutProvider } from '@/context/CheckoutContext';
import ProgressBar from '@/components/ProgressBar';
import CartScreen from '@/components/CartScreen';
import AddressScreen from '@/components/AddressScreen';
import PaymentScreen from '@/components/PaymentScreen';
import SuccessScreen from '@/components/SuccessScreen';

export default function CheckoutShell({ initialCart }) {
    const [step, setStep] = useState(1); // 1: Cart, 2: Address, 3: Payment, 4: Success

    return (
        <CheckoutProvider initialCart={initialCart}>
            <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 16px 60px' }}>
                {/* Progress bar – hidden on success screen */}
                {step < 4 && <ProgressBar currentStep={step} />}

                {/* Screen Router */}
                <div className="animate-fade-in" key={step}>
                    {step === 1 && <CartScreen onNext={() => setStep(2)} />}
                    {step === 2 && <AddressScreen onNext={() => setStep(3)} onBack={() => setStep(1)} />}
                    {step === 3 && <PaymentScreen onNext={() => setStep(4)} onBack={() => setStep(2)} />}
                    {step === 4 && <SuccessScreen />}
                </div>
            </main>
        </CheckoutProvider>
    );
}
