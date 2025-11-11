import { Variants } from 'framer-motion';

export const fadeInUp: Variants = {
	hidden: { opacity: 0, y: 24 },
	show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
};

export const fadeIn: Variants = {
	hidden: { opacity: 0 },
	show: { opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
};

export const staggerContainer: Variants = {
	hidden: {},
	show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

export const cardHover = { whileHover: { scale: 1.02, y: -2 }, whileTap: { scale: 0.99 } } as const;

export const tiltHover = { whileHover: { rotateX: -2, rotateY: 2, scale: 1.01 }, transition: { type: 'spring', stiffness: 200, damping: 20 } } as const;

export const softReveal: Variants = {
	hidden: { opacity: 0, y: 12, filter: 'blur(4px)' },
	show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: 'easeOut' } },
};

export const sectionReveal: Variants = {
	hidden: { opacity: 0, y: 20 },
	show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
};


