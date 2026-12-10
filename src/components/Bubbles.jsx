import { useState, useEffect, useRef } from 'react';

export default function Bubbles() {
    const [bubbles, setBubbles] = useState([]);
    const [splashes, setSplashes] = useState([]);
    const timerRef = useRef(null); 

    useEffect(() => {
        const createBubble = () => {
            const id = Date.now() + Math.random();
            const newBubble = {
                id,
                size: Math.random() * 40 + 20,  
                left: Math.random() * 100,  
                duration: Math.random() * 10 + 10,  
                isPopped: false,
            };

            setBubbles(prev => {
                if (prev.length > 20) return prev;  
                return [...prev, newBubble];
            });
        };

        timerRef.current = setInterval(createBubble, 800);
        return () => clearInterval(timerRef.current);
    }, []);

    const popBubble = (id, size, e) => {
         
        const rect = e.currentTarget.getBoundingClientRect();
        const top = rect.top + rect.height / 2;
        const left = rect.left + rect.width / 2;

         
        setBubbles(prev => prev.map(b => 
            b.id === id ? { ...b, isPopped: true } : b
        ));

         
        const splashId = Date.now();
        setSplashes(prev => [...prev, { id: splashId, top, left, size }]);

         
        setTimeout(() => {
            setBubbles(prev => prev.filter(b => b.id !== id));
        }, 150);

         
        setTimeout(() => {
            setSplashes(prev => prev.filter(s => s.id !== splashId));
        }, 400);
    };

    const handleAnimationEnd = (id) => {
        setBubbles(prev => prev.filter(b => b.id !== id));
    };

    return (
        <div className="bg-bubbles">
            
            {splashes.map(splash => (
                <div 
                    key={splash.id} 
                    className="splash" 
                    style={{ 
                        top: `${splash.top}px`, 
                        left: `${splash.left}px`, 
                        width: `${splash.size}px`, 
                        height: `${splash.size}px` 
                    }}
                >
                    <div className="splash-ring"></div>
                    <div className="splash-drops">
                        <span></span><span></span><span></span>
                        <span></span><span></span><span></span>
                    </div>
                </div>
            ))}

            
            {bubbles.map(bubble => (
                <div
                    key={bubble.id}
                    className={`bubble ${bubble.isPopped ? 'popped' : ''}`}
                    onClick={(e) => popBubble(bubble.id, bubble.size, e)}
                    onAnimationEnd={() => handleAnimationEnd(bubble.id)}
                    style={{
                        left: `${bubble.left}%`,
                        width: `${bubble.size}px`,
                        height: `${bubble.size}px`,
                        animationDuration: `${bubble.duration}s`,
                    }}
                />
            ))}
        </div>
    );
}