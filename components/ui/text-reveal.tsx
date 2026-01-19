'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface TextRevealProps {
    children: string;
    className?: string;
    delay?: number;
    duration?: number;
    stagger?: number;
}

export const TextReveal = ({
    children,
    className,
    delay = 0,
    duration = 0.5,
    stagger = 0.02
}: TextRevealProps) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });

    const words = children.split(" ");

    return (
        <span ref={ref} className={className}>
            {words.map((word, i) => (
                <span key={i} className="inline-block whitespace-nowrap mr-[0.2em] overflow-hidden align-bottom">
                    <motion.span
                        className="inline-block"
                        initial={{ y: "100%" }}
                        animate={isInView ? { y: 0 } : { y: "100%" }}
                        transition={{
                            duration: duration,
                            ease: [0.33, 1, 0.68, 1], // Cubic bezier for smooth "editorial" feel
                            delay: delay + (i * stagger)
                        }}
                    >
                        {word}
                    </motion.span>
                </span>
            ))}
        </span>
    );
};
