import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useLanguage } from '../contexts/LanguageContext';
import { reviewsService } from '../services/api';
import { fadeIn } from '../animations/scrollAnimations';

const ReviewsSection = () => {
    const { t } = useLanguage();
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
    const [reviews, setReviews] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const response = await reviewsService.getReviews();
                console.log('Reviews response:', response); // Debug log
                if (response && response.success && Array.isArray(response.data)) {
                    setReviews(response.data);
                } else if (Array.isArray(response)) {
                    // Fallback if structure is just array
                    setReviews(response);
                } else {
                    console.error('Invalid reviews data structure:', response);
                }
            } catch (error) {
                console.error('Failed to fetch reviews:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchReviews();
    }, []);

    const nextReview = () => {
        setCurrentIndex((prev) => (prev + 1) % reviews.length);
    };

    const prevReview = () => {
        setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    };

    useEffect(() => {
        if (reviews.length === 0) return;

        const interval = setInterval(nextReview, 5000);
        return () => clearInterval(interval);
    }, [reviews.length]);

    if (isLoading) {
        return <div className="py-24 text-center text-ivory">{t('reviews.loading')}</div>;
    }

    if (!reviews || reviews.length === 0) {
        return null;
    }

    const currentReview = reviews[currentIndex];

    if (!currentReview) {
        return null;
    }

    return (
        <section id="reviews" className="relative py-24 bg-gradient-to-b from-black-deep to-red-japanese/10">
            <div className="container mx-auto px-6">
                <motion.div
                    className="text-center mb-12 md:mb-16 px-4"
                    variants={fadeIn}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-display text-ivory mb-4">
                        {t('reviews.title')}
                    </h2>
                    <p className="text-ivory/70 text-base md:text-lg">
                        {t('reviews.subtitle')}
                    </p>
                </motion.div>

                <motion.div
                    ref={ref}
                    className="max-w-4xl mx-auto"
                    variants={fadeIn}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    <div className="relative glassmorphism rounded-lg p-8 md:p-12">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.5 }}
                            >
                                {/* Stars */}
                                <div className="flex justify-center gap-2 mb-6">
                                    {[...Array(currentReview.rating)].map((_, i) => (
                                        <FiStar key={i} className="text-gold-accent fill-gold-accent text-xl" />
                                    ))}
                                </div>

                                {/* Quote */}
                                <p className="text-ivory text-lg md:text-xl text-center mb-6 italic leading-relaxed">
                                    "{currentReview.comment}"
                                </p>

                                {/* Author */}
                                <div className="text-center">
                                    <p className="text-red-japanese font-bold text-lg">{currentReview.name}</p>
                                    <p className="text-ivory/60 text-sm">{new Date(currentReview.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Navigation */}
                        <div className="flex justify-center items-center gap-4 mt-8">
                            <button
                                onClick={prevReview}
                                className="text-ivory hover:text-red-japanese transition-colors p-2"
                                aria-label="Previous review"
                            >
                                <FiChevronLeft size={24} />
                            </button>

                            <div className="flex gap-2">
                                {reviews.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentIndex(index)}
                                        className={`w-2 h-2 rounded-full transition-all ${index === currentIndex ? 'bg-red-japanese w-6' : 'bg-ivory/30'
                                            }`}
                                        aria-label={`Go to review ${index + 1}`}
                                    />
                                ))}
                            </div>

                            <button
                                onClick={nextReview}
                                className="text-ivory hover:text-red-japanese transition-colors p-2"
                                aria-label="Next review"
                            >
                                <FiChevronRight size={24} />
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ReviewsSection;
