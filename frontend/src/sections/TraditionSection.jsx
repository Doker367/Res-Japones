import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../contexts/LanguageContext';
import KanjiDecoration from '../components/ui/KanjiDecoration';
import { fadeIn, slideUp } from '../animations/scrollAnimations';

const TraditionSection = () => {
    const { t } = useLanguage();
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

    return (
        <section id="tradition" className="relative py-24 bg-black-deep pattern-asanoha overflow-hidden">
            <KanjiDecoration text="伝統" position="top-left" />
            <KanjiDecoration text="匠" position="bottom-right" />

            <div className="container mx-auto px-6">
                <motion.div
                    ref={ref}
                    className="max-w-4xl mx-auto text-center"
                    variants={fadeIn}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    <motion.div
                        className="text-red-japanese text-5xl md:text-7xl font-serif-jp mb-6"
                        variants={slideUp}
                    >
                        伝統
                    </motion.div>

                    <motion.h2
                        className="text-3xl md:text-4xl lg:text-5xl font-display text-ivory mb-8 px-4"
                        variants={slideUp}
                    >
                        {t('tradition.title')}
                    </motion.h2>

                    <motion.div
                        className="space-y-6 text-ivory/80 text-base md:text-lg leading-relaxed px-4"
                        variants={slideUp}
                    >
                        <p>
                            {t('tradition.intro')} <span className="text-red-japanese font-serif-jp">匠</span> (Takumi),
                            {t('tradition.description')}
                        </p>

                        <p>
                            {t('tradition.philosophy1')} <span className="text-red-japanese font-serif-jp">{t('tradition.wabiSabi')}</span> {t('tradition.philosophy2')}
                        </p>

                        <p>
                            {t('tradition.philosophy3')} <span className="text-red-japanese font-serif-jp">{t('tradition.ma')}</span> {t('tradition.philosophy4')}
                        </p>
                    </motion.div>

                    {/* Timeline or highlights */}
                    <motion.div
                        className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 mt-12 md:mt-16 px-4"
                        variants={slideUp}
                    >
                        <div className="glassmorphism p-6 rounded-lg">
                            <div className="text-3xl md:text-4xl font-serif-jp text-red-japanese mb-2">30+</div>
                            <p className="text-ivory/70 text-sm md:text-base">{t('tradition.stats.years')}</p>
                        </div>
                        <div className="glassmorphism p-6 rounded-lg">
                            <div className="text-3xl md:text-4xl font-serif-jp text-red-japanese mb-2">匠</div>
                            <p className="text-ivory/70 text-sm md:text-base">{t('tradition.stats.masters')}</p>
                        </div>
                        <div className="glassmorphism p-6 rounded-lg">
                            <div className="text-3xl md:text-4xl font-serif-jp text-red-japanese mb-2">侘寂</div>
                            <p className="text-ivory/70 text-sm md:text-base">{t('tradition.stats.philosophy')}</p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default TraditionSection;
