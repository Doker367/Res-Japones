import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMapPin, FiClock, FiPhone } from 'react-icons/fi';
import { useLanguage } from '../contexts/LanguageContext';
import { fadeIn, slideUp } from '../animations/scrollAnimations';

const LocationSection = () => {
    const { t } = useLanguage();
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

    return (
        <section className="relative py-24 bg-black-deep">
            <div className="container mx-auto px-6">
                <motion.div
                    className="text-center mb-12 md:mb-16 px-4"
                    variants={fadeIn}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-display text-ivory mb-4">
                        <span className="text-red-japanese">{t('location.title')}</span>
                    </h2>
                </motion.div>

                <motion.div
                    ref={ref}
                    className="grid md:grid-cols-2 gap-12 items-start"
                    variants={fadeIn}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    {/* Map */}
                    <div className="glassmorphism rounded-lg overflow-hidden h-96">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.123456789!2d-99.123456!3d19.123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA3JzI0LjQiTiA5OcKwMDcnMjQuNCJX!5e0!3m2!1sen!2smx!4v1234567890"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Restaurant Location"
                        />
                    </div>

                    {/* Info */}
                    <motion.div
                        className="space-y-6"
                        variants={slideUp}
                    >
                        <div className="glassmorphism p-4 md:p-6 rounded-lg">
                            <div className="flex items-start gap-4">
                                <FiMapPin className="text-red-japanese text-xl md:text-2xl mt-1 flex-shrink-0" />
                                <div>
                                    <h3 className="text-ivory font-bold text-base md:text-lg mb-2">{t('location.address')}</h3>
                                    <p className="text-ivory/70 text-sm md:text-base">
                                        {t('location.addressLine1')}<br />
                                        {t('location.addressLine2')}<br />
                                        {t('location.addressLine3')}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="glassmorphism p-4 md:p-6 rounded-lg">
                            <div className="flex items-start gap-4">
                                <FiClock className="text-red-japanese text-xl md:text-2xl mt-1 flex-shrink-0" />
                                <div>
                                    <h3 className="text-ivory font-bold text-base md:text-lg mb-2">{t('location.hours')}</h3>
                                    <div className="text-ivory/70 space-y-1 text-sm md:text-base">
                                        <p><span className="text-red-japanese">{t('location.tuesdaySunday')}</span></p>
                                        <p className="ml-4">{t('location.lunch')}</p>
                                        <p className="ml-4">{t('location.dinner')}</p>
                                        <p className="mt-2"><span className="text-red-japanese">{t('location.monday')}</span> {t('location.closed')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="glassmorphism p-4 md:p-6 rounded-lg">
                            <div className="flex items-start gap-4">
                                <FiPhone className="text-red-japanese text-xl md:text-2xl mt-1 flex-shrink-0" />
                                <div>
                                    <h3 className="text-ivory font-bold text-base md:text-lg mb-2">{t('location.contact')}</h3>
                                    <div className="text-ivory/70 space-y-1 text-sm md:text-base">
                                        <p>📞 {t('location.phoneNumber')}</p>
                                        <p>📧 {t('location.emailAddress')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default LocationSection;
