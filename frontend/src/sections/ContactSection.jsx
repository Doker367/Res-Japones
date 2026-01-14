import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../contexts/LanguageContext';
import Button from '../components/common/Button';
import { contactService } from '../services/api';
import { fadeIn, slideUp } from '../animations/scrollAnimations';

const ContactSection = () => {
    const { t } = useLanguage();
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus({ type: '', message: '' });

        try {
            const response = await contactService.submitContact(formData);
            setStatus({ type: 'success', message: response.message || t('contact.success') });
            setFormData({ name: '', email: '', phone: '', message: '' });
        } catch (error) {
            setStatus({
                type: 'error',
                message: error.response?.data?.message || t('contact.error')
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="relative py-24 bg-gradient-to-b from-red-japanese/10 to-black-deep">
            <div className="container mx-auto px-6">
                <motion.div
                    className="text-center mb-12 md:mb-16 px-4"
                    variants={fadeIn}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-display text-ivory mb-4">
                        {t('contact.title')} <span className="text-red-japanese">{t('contact.titleHighlight')}</span>
                    </h2>
                    <p className="text-ivory/70 text-base md:text-lg">
                        {t('contact.subtitle')}
                    </p>
                </motion.div>

                <motion.div
                    ref={ref}
                    className="max-w-2xl mx-auto glassmorphism rounded-lg p-8 md:p-12"
                    variants={fadeIn}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <motion.div variants={slideUp}>
                            <label htmlFor="name" className="block text-ivory mb-2 font-medium text-sm md:text-base">
                                {t('contact.name')} {t('contact.required')}
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full bg-ivory/10 text-ivory placeholder-ivory/50 px-4 py-3 rounded-lg border border-ivory/20 focus:outline-none focus:border-red-japanese transition-colors text-sm md:text-base"
                                placeholder={t('contact.name')}
                            />
                        </motion.div>

                        <motion.div variants={slideUp}>
                            <label htmlFor="email" className="block text-ivory mb-2 font-medium text-sm md:text-base">
                                {t('contact.email')} {t('contact.required')}
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full bg-ivory/10 text-ivory placeholder-ivory/50 px-4 py-3 rounded-lg border border-ivory/20 focus:outline-none focus:border-red-japanese transition-colors text-sm md:text-base"
                                placeholder={t('contact.email')}
                            />
                        </motion.div>

                        <motion.div variants={slideUp}>
                            <label htmlFor="phone" className="block text-ivory mb-2 font-medium text-sm md:text-base">
                                {t('contact.phone')} <span className="text-ivory/50 text-xs">{t('contact.optional')}</span>
                            </label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full bg-ivory/10 text-ivory placeholder-ivory/50 px-4 py-3 rounded-lg border border-ivory/20 focus:outline-none focus:border-red-japanese transition-colors text-sm md:text-base"
                                placeholder={t('location.phoneNumber')}
                            />
                        </motion.div>

                        <motion.div variants={slideUp}>
                            <label htmlFor="message" className="block text-ivory mb-2 font-medium text-sm md:text-base">
                                {t('contact.message')} {t('contact.required')}
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows="5"
                                className="w-full bg-ivory/10 text-ivory placeholder-ivory/50 px-4 py-3 rounded-lg border border-ivory/20 focus:outline-none focus:border-red-japanese transition-colors resize-none text-sm md:text-base"
                                placeholder={t('contact.messagePlaceholder')}
                            />
                        </motion.div>

                        {status.message && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`p-4 rounded-lg text-sm md:text-base ${status.type === 'success'
                                        ? 'bg-green-500/20 border border-green-500/50 text-green-300'
                                        : 'bg-red-500/20 border border-red-500/50 text-red-300'
                                    }`}
                            >
                                {status.message}
                            </motion.div>
                        )}

                        <motion.div variants={slideUp}>
                            <Button
                                type="submit"
                                variant="primary"
                                disabled={isSubmitting}
                                className="w-full"
                            >
                                {isSubmitting ? t('contact.sending') : t('contact.send')}
                            </Button>
                        </motion.div>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default ContactSection;
