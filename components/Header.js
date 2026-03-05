'use client';

import Link from 'next/link';

export default function Header() {
    return (
        <header
            style={{
                background: 'rgba(255,255,255,0.85)',
                backdropFilter: 'blur(12px)',
                borderBottom: '1px solid #D1FAE5',
                position: 'sticky',
                top: 0,
                zIndex: 50,
                boxShadow: '0 2px 20px rgba(45,125,70,0.08)',
            }}
        >
            <div
                style={{
                    maxWidth: '1100px',
                    margin: '0 auto',
                    padding: '0 20px',
                    height: '64px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                {/* Logo */}
                <Link href="/" style={{ textDecoration: 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div
                            style={{
                                width: '38px',
                                height: '38px',
                                background: 'linear-gradient(135deg, #2D7D46, #1B5E32)',
                                borderRadius: '10px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '20px',
                                boxShadow: '0 4px 12px rgba(45,125,70,0.3)',
                            }}
                        >
                            🌿
                        </div>
                        <div>
                            <span
                                style={{
                                    fontSize: '20px',
                                    fontWeight: '800',
                                    background: 'linear-gradient(135deg, #2D7D46, #1B5E32)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                    letterSpacing: '-0.02em',
                                }}
                            >
                                EcoYaan
                            </span>
                            <div style={{ fontSize: '10px', color: '#6EE7B7', fontWeight: '500', marginTop: '-2px' }}>
                                Sustainable Living
                            </div>
                        </div>
                    </div>
                </Link>

                {/* Trust badges */}
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <span
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            fontSize: '12px',
                            color: '#065F46',
                            fontWeight: '500',
                        }}
                    >
                        🔒 Secure Checkout
                    </span>
                    <span
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            fontSize: '12px',
                            color: '#065F46',
                            fontWeight: '500',
                            '@media (max-width: 480px)': { display: 'none' },
                        }}
                    >
                        🌍 Carbon Neutral
                    </span>
                </div>
            </div>
        </header>
    );
}
