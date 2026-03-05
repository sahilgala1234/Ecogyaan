'use client';

const steps = [
    { id: 1, label: 'Cart', icon: '🛒' },
    { id: 2, label: 'Address', icon: '📦' },
    { id: 3, label: 'Payment', icon: '💳' },
];

export default function ProgressBar({ currentStep }) {
    return (
        <div
            style={{
                maxWidth: '500px',
                margin: '0 auto',
                padding: '24px 20px 0',
            }}
        >
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                }}
            >
                {steps.map((step, index) => (
                    <div
                        key={step.id}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            position: 'relative',
                            zIndex: 1,
                            flex: index < steps.length - 1 ? 1 : 'none',
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                            {/* Step Circle */}
                            <div
                                style={{
                                    width: '44px',
                                    height: '44px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '18px',
                                    fontWeight: '700',
                                    transition: 'all 0.4s ease',
                                    flexShrink: 0,
                                    ...(step.id < currentStep
                                        ? {
                                            background: 'linear-gradient(135deg, #4CAF6B, #2D7D46)',
                                            boxShadow: '0 4px 12px rgba(45,125,70,0.4)',
                                            fontSize: '20px',
                                        }
                                        : step.id === currentStep
                                            ? {
                                                background: 'linear-gradient(135deg, #2D7D46, #1B5E32)',
                                                boxShadow: '0 0 0 4px rgba(45,125,70,0.2), 0 4px 12px rgba(45,125,70,0.3)',
                                                fontSize: '18px',
                                            }
                                            : {
                                                background: '#F3F4F6',
                                                border: '2px solid #E5E7EB',
                                                color: '#9CA3AF',
                                                fontSize: '14px',
                                                fontWeight: '600',
                                            }),
                                }}
                            >
                                {step.id < currentStep ? '✓' : step.icon}
                            </div>

                            {/* Connector line */}
                            {index < steps.length - 1 && (
                                <div
                                    style={{
                                        flex: 1,
                                        height: '3px',
                                        borderRadius: '2px',
                                        background: step.id < currentStep
                                            ? 'linear-gradient(90deg, #4CAF6B, #2D7D46)'
                                            : '#E5E7EB',
                                        transition: 'background 0.4s ease',
                                        margin: '0 4px',
                                    }}
                                />
                            )}
                        </div>

                        {/* Step label */}
                        <div
                            style={{
                                marginTop: '8px',
                                fontSize: '12px',
                                fontWeight: step.id === currentStep ? '700' : '500',
                                color: step.id < currentStep
                                    ? '#2D7D46'
                                    : step.id === currentStep
                                        ? '#1B5E32'
                                        : '#9CA3AF',
                                transition: 'color 0.3s ease',
                                textAlign: 'center',
                                minWidth: '50px',
                                position: 'absolute',
                                bottom: '-22px',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {step.label}
                        </div>
                    </div>
                ))}
            </div>
            <div style={{ height: '30px' }} /> {/* Space for labels below */}
        </div>
    );
}
