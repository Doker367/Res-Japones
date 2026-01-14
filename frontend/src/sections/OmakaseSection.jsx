import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../contexts/LanguageContext';
import Button from '../components/common/Button';
import KanjiDecoration from '../components/ui/KanjiDecoration';
import { slideLeft, slideRight } from '../animations/scrollAnimations';

const OmakaseSection = () => {
    const { t } = useLanguage();
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

    return (
        <section id="omakase" className="relative py-24 bg-gradient-to-b from-black-deep to-red-japanese/10">
            <KanjiDecoration text="おまかせ" position="center" />

            <div className="container mx-auto px-4 md:px-6">
                <div ref={ref} className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                    {/* Left Side - Text Content */}
                    <motion.div
                        variants={slideRight}
                        initial="hidden"
                        animate={inView ? 'visible' : 'hidden'}
                    >
                        <div className="text-5xl md:text-6xl lg:text-7xl font-serif-jp text-red-japanese mb-6">
                            おまかせ
                        </div>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-ivory mb-6">
                            {t('omakase.title')}
                        </h2>
                        <p className="text-ivory/80 text-base md:text-lg mb-6 leading-relaxed">
                            <span className="font-serif-jp text-red-japanese">おまかせ</span> {t('omakase.description')}
                        </p>
                        <p className="text-ivory/70 mb-8 leading-relaxed text-sm md:text-base">
                            {t('omakase.story')}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button variant="primary">
                                {t('omakase.reserve')}
                            </Button>
                            <div className="text-ivory/60 text-sm md:text-base">
                                <p className="text-sm">{t('omakase.priceFrom')} <span className="text-red-japanese font-bold text-xl">$120</span> {t('omakase.perPerson')}</p>
                                <p className="text-xs mt-1">{t('omakase.advanceBooking')}</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side - Visual */}
                    <motion.div
                        variants={slideLeft}
                        initial="hidden"
                        animate={inView ? 'visible' : 'hidden'}
                        className="relative"
                    >
                        <div className="relative aspect-square glassmorphism rounded-lg overflow-hidden">
                            {/* Imagen del platillo del día */}
                            <img 
                                src="https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&q=80&w=800" 
                                alt="Recomendación del Chef - Platillo del día"
                                className="w-full h-full object-cover"
                                loading="lazy"
                            />
                            
                            {/* Overlay con información */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black-deep/90 via-black-deep/40 to-transparent flex items-end">
                                <div className="p-6 w-full">
                                    <p className="text-ivory/90 text-lg font-serif-jp mb-1">
                                        本日のおすすめ
                                    </p>
                                    <p className="text-ivory/70 text-sm">
                                        {t('omakase.dailyRecommendation')}
                                    </p>
                                </div>
                            </div>

                            {/* Decorative border */}
                            <div className="absolute inset-0 border-4 border-gold-accent/20 rounded-lg pointer-events-none" />
                        </div>

                        {/* Floating badge */}
                        <motion.div
                            className="absolute -top-6 -right-6 bg-red-japanese text-ivory px-6 py-3 rounded-full shadow-lg"
                            animate={{
                                y: [0, -10, 0],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: 'easeInOut'
                            }}
                        >
                            <p className="text-sm font-bold">{t('omakase.premiumSelection')}</p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default OmakaseSection;
