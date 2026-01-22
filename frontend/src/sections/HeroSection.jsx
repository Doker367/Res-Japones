import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../contexts/LanguageContext';
import Button from '../components/common/Button';
import KanjiDecoration from '../components/ui/KanjiDecoration';
import { fadeIn, slideUp } from '../animations/scrollAnimations';

const HeroSection = () => {
    const { t } = useLanguage();
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Video Background */}
            <div className="absolute inset-0 w-full h-full overflow-hidden">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover"
                >
                    <source src={import.meta.env.BASE_URL + "img/menu/videoHover.mp4"} type="video/mp4" />
                </video>
                
                {/* Dark overlay para mejorar legibilidad */}
                <div className="absolute inset-0 bg-black-deep/70" />
            </div>

            {/* Animated Background Pattern (encima del video) */}
            <div className="absolute inset-0">
                <motion.div
                    className="absolute inset-0 opacity-20"
                    animate={{
                        backgroundPosition: ['0% 0%', '100% 100%'],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        repeatType: 'reverse',
                    }}
                    style={{
                        backgroundImage: 'radial-gradient(circle, rgba(193,18,31,0.3) 1px, transparent 1px)',
                        backgroundSize: '50px 50px',
                    }}
                />
            </div>

            {/* Kanji Decoration */}
            <KanjiDecoration text="寿司" position="center" className="opacity-[0.03]" />

            {/* Content */}
            <motion.div
                ref={ref}
                className="relative z-10 text-center px-4 md:px-6 max-w-4xl"
                variants={fadeIn}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
            >
                <motion.h1
                    className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-ivory mb-6"
                    variants={slideUp}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                    transition={{ delay: 0.2 }}
                >
                    <span className="block text-red-japanese font-serif-jp mb-4 text-5xl sm:text-6xl md:text-7xl">おまかせ</span>
                    {t('hero.title')}
                </motion.h1>

                <motion.p
                    className="text-ivory/80 text-base sm:text-lg md:text-xl mb-8 max-w-2xl mx-auto px-4"
                    variants={slideUp}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                    transition={{ delay: 0.4 }}
                >
                    {t('hero.subtitle')}
                </motion.p>

                <motion.div
                    className="flex flex-col sm:flex-row gap-4 justify-center px-4"
                    variants={slideUp}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                    transition={{ delay: 0.6 }}
                >
                    <Button variant="primary" onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}>
                        {t('hero.cta')}
                    </Button>
                    <Button variant="secondary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                        {t('hero.reserve')}
                    </Button>
                </motion.div>

                {/* Scroll Indicator - oculto en móvil */}
                <motion.div
                    className="hidden md:block absolute bottom-10 left-1/2 -translate-x-1/2"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <div className="w-6 h-10 border-2 border-ivory/30 rounded-full flex items-start justify-center p-2">
                        <motion.div
                            className="w-1.5 h-1.5 bg-red-japanese rounded-full"
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </div>
                </motion.div>
            </motion.div>

            {/* Gradient Overlay */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black-deep to-transparent" />
        </section>
    );
};

export default HeroSection;
