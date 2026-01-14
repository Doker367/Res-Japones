import { useEffect, useRef } from 'react';
import './SakuraAnimation.css';

const SakuraAnimation = ({ isActive = true, petalCount = 20 }) => {
    const containerRef = useRef(null);

    useEffect(() => {
        if (!isActive || !containerRef.current) return;

        const container = containerRef.current;
        const petals = [];

        // Create petals
        for (let i = 0; i < petalCount; i++) {
            const petal = document.createElement('div');
            petal.className = 'sakura-petal';

            // Random properties for each petal
            const size = Math.random() * 10 + 5; // 5-15px
            const leftPosition = Math.random() * 100; // 0-100%
            const animationDuration = Math.random() * 8 + 8; // 8-16s
            const animationDelay = Math.random() * 5; // 0-5s
            const opacity = Math.random() * 0.3 + 0.2; // 0.2-0.5

            petal.style.width = `${size}px`;
            petal.style.height = `${size}px`;
            petal.style.left = `${leftPosition}%`;
            petal.style.animationDuration = `${animationDuration}s`;
            petal.style.animationDelay = `${animationDelay}s`;
            petal.style.opacity = opacity;

            container.appendChild(petal);
            petals.push(petal);
        }

        // Cleanup
        return () => {
            petals.forEach(petal => petal.remove());
        };
    }, [isActive, petalCount]);

    if (!isActive) return null;

    return <div ref={containerRef} className="sakura-container" aria-hidden="true" />;
};

export default SakuraAnimation;
