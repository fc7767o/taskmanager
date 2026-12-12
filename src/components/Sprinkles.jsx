import { useState, useEffect } from 'react';

export default function Sprinkles() {
    const [sprinkles, setSprinkles] = useState([]);

    useEffect(() => {
        let lastTime = 0;

        const handleMouseMove = (e) => {
            // Ограничиваем частоту создания частиц (каждые 50 мс), чтобы не было лагов
            const now = Date.now();
            if (now - lastTime < 40) return;
            lastTime = now;

            const newSprinkle = {
                id: Date.now() + Math.random(),
                x: e.clientX,
                y: e.clientY,
                color: ['#ffb3ba', '#ffdfba', '#ffffba', '#baffc9', '#bae1ff', '#e0bbff', '#ff6b8b'][Math.floor(Math.random() * 7)],
                size: Math.random() * 8 + 4, // Размер от 4 до 12px
                rotation: Math.random() * 360,
                // Немного случайного разброса, чтобы они не летели строго по линии
                offsetX: (Math.random() - 0.5) * 20,
                offsetY: (Math.random() - 0.5) * 20,
            };

            setSprinkles(prev => [...prev, newSprinkle]);

            // Удаляем частицу через 1.5 секунды, чтобы она не оставалась навсегда
            setTimeout(() => {
                setSprinkles(prev => prev.filter(s => s.id !== newSprinkle.id));
            }, 1500);
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <div className="sprinkles-container">
            {sprinkles.map(s => (
                <div
                    key={s.id}
                    className="sprinkle"
                    style={{
                        left: s.x,
                        top: s.y,
                        width: s.size,
                        height: s.size,
                        backgroundColor: s.color,
                        transform: `translate(${s.offsetX}px, ${s.offsetY}px) rotate(${s.rotation}deg)`,
                        borderRadius: Math.random() > 0.5 ? '50%' : '4px', // Смесь кружочков и палочек
                    }}
                />
            ))}
        </div>
    );
}