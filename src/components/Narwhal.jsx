export default function Narwhal() { // Имя функции можно оставить, чтобы не менять импорты
    return (
        <div className="narwhal-container">
            <svg 
                viewBox="0 0 400 300" 
                className="narwhal-svg"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    {/* Градиент для тельца кита (насыщенный, но пастельный) */}
                    <linearGradient id="whaleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#bae1ff" />
                        <stop offset="100%" stopColor="#e0bbff" />
                    </linearGradient>

                    {/* Градиент для брюшка */}
                    <linearGradient id="bellyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#ffffff" />
                        <stop offset="100%" stopColor="#f0f0f0" />
                    </linearGradient>

                    {/* Свечение для фонтана */}
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                        <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>

                {/* Хвост кита */}
                <path d="M 70 200 C 30 160 10 170 20 200 C 30 230 50 240 80 220 Z" fill="url(#whaleGrad)" stroke="#80deea" strokeWidth="3" strokeLinejoin="round" />
                <path d="M 70 200 C 30 240 10 250 20 220 C 30 190 50 180 80 200 Z" fill="url(#whaleGrad)" stroke="#80deea" strokeWidth="3" strokeLinejoin="round" />

                {/* Основное тело (толстенькое и милое) */}
                <path d="M 80 200 C 80 120 250 100 320 150 C 360 180 360 230 320 250 C 250 270 100 250 80 200 Z" fill="url(#whaleGrad)" stroke="#80deea" strokeWidth="3" />

                {/* Брюшко */}
                <path d="M 110 220 C 180 250 280 250 330 230 C 280 260 150 260 110 220 Z" fill="url(#bellyGrad)" stroke="#80deea" strokeWidth="2" />

                {/* Плавник снизу */}
                <path d="M 180 255 Q 190 280 220 270 Q 210 250 200 245 Z" fill="url(#whaleGrad)" stroke="#80deea" strokeWidth="3" strokeLinejoin="round" />
                
                {/* Плавник сбоку */}
                <path d="M 220 230 Q 230 260 250 250 Q 240 230 230 220 Z" fill="url(#whaleGrad)" stroke="#80deea" strokeWidth="2" strokeLinejoin="round" opacity="0.8" />

                {/* --- МАГИЧЕСКИЙ ФОНТАН --- */}
                <g filter="url(#glow)">
                    {/* Струи воды/магии */}
                    <path d="M 250 130 Q 240 70 200 50" fill="none" stroke="#bae1ff" strokeWidth="4" strokeLinecap="round" />
                    <path d="M 250 130 Q 260 60 300 40" fill="none" stroke="#e0bbff" strokeWidth="4" strokeLinecap="round" />
                    <path d="M 250 130 Q 250 80 250 40" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
                    
                    {/* Капли/искры */}
                    <circle cx="200" cy="50" r="6" fill="#bae1ff" />
                    <circle cx="300" cy="40" r="8" fill="#e0bbff" />
                    <circle cx="250" cy="30" r="5" fill="#ffffff" />
                    <circle cx="230" cy="70" r="4" fill="#ffb3ba" />
                    <circle cx="280" cy="60" r="5" fill="#ffffba" />
                </g>

                {/* Глазки (милые, закрытые от удовольствия) */}
                <path d="M 290 160 Q 300 150 310 160" fill="none" stroke="#5c3a4d" strokeWidth="4" strokeLinecap="round" />
                <path d="M 320 165 Q 330 155 340 165" fill="none" stroke="#5c3a4d" strokeWidth="4" strokeLinecap="round" />

                {/* Румянец */}
                <circle cx="290" cy="180" r="10" fill="#ffb3ba" opacity="0.7" />
                <circle cx="340" cy="185" r="10" fill="#ffb3ba" opacity="0.7" />

                {/* Ротик (улыбочка) */}
                <path d="M 310 190 Q 315 200 325 195" fill="none" stroke="#5c3a4d" strokeWidth="3" strokeLinecap="round" />

                {/* Пузырьки */}
                <circle cx="360" cy="200" r="6" fill="none" stroke="#80deea" strokeWidth="2" />
                <circle cx="375" cy="180" r="10" fill="none" stroke="#80deea" strokeWidth="2" />
            </svg>
            
            {/* Звездочки вокруг кита */}
            <div className="narwhal-star s1">✦</div>
            <div className="narwhal-star s2">★</div>
            <div className="narwhal-star s3">✧</div>
        </div>
    );
}