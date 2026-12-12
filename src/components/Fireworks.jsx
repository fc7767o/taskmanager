import { useEffect, useState } from 'react';

export default function Fireworks({ show }) {
    const [bursts, setBursts] = useState([]);

    useEffect(() => {
        if (!show) {
            setBursts([]);
            return;
        }

        // 6 залпов, взрываются ОДНОВРЕМЕННО
        const newBursts = Array.from({ length: 6 }).map((_, burstIndex) => {
            const x = Math.random() * 80 + 10; 
            const y = Math.random() * 60 + 20;
            
            const delay = 0; // <--- ВОТ ЗДЕСЬ УБРАЛИ ЗАДЕРЖКУ

            const particles = Array.from({ length: 60 }).map((_, pIndex) => {
                const angle = Math.random() * Math.PI * 2;
                const velocity = Math.random() * 250 + 150; 
                
                const tx = Math.cos(angle) * velocity;
                const ty = Math.sin(angle) * velocity;

                return {
                    id: `${burstIndex}-${pIndex}`,
                    tx: `${tx}px`,
                    ty: `${ty}px`,
                    color: ['#ffb3ba', '#ffdfba', '#ffffba', '#baffc9', '#bae1ff', '#e0bbff', '#ff6b8b', '#ffffff'][Math.floor(Math.random() * 8)],
                    size: Math.random() * 15 + 8, 
                };
            });

            return { id: burstIndex, x, y, delay, particles };
        });

        setBursts(newBursts);

        const timer = setTimeout(() => {
            setBursts([]);
        }, 6000);

        return () => clearTimeout(timer);
    }, [show]);

    if (bursts.length === 0) return null;

    return (
        <div className="fireworks-container">
            {bursts.map(burst => (
                <div 
                    key={burst.id} 
                    className="burst-point" 
                    style={{ left: `${burst.x}%`, top: `${burst.y}%` }}
                >
                    <div className="firework-flash" style={{ animationDelay: `${burst.delay}s` }} />

                    {burst.particles.map(p => (
                        <div
                            key={p.id}
                            className="firework-particle"
                            style={{
                                '--tx': p.tx,
                                '--ty': p.ty,
                                '--color': p.color,
                                backgroundColor: p.color,
                                width: `${p.size}px`,
                                height: `${p.size}px`,
                                animationDelay: `${burst.delay}s`,
                                boxShadow: `0 0 15px ${p.color}, 0 0 30px ${p.color}, 0 0 50px ${p.color}`
                            }}
                        />
                    ))}
                </div>
            ))}
        </div>
    );
}