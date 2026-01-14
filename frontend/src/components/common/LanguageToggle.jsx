import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';

const LanguageToggle = () => {
    const { language, toggleLanguage } = useLanguage();

    return (
        <motion.button
            onClick={toggleLanguage}
            className="relative flex items-center gap-2 px-4 py-2 bg-black-deep/50 backdrop-blur-sm border border-gold-accent/30 rounded-full hover:border-gold-accent/60 transition-all duration-300 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Cambiar idioma / Change language"
        >
            {/* Icono de globo terráqueo con estilo japonés */}
            <div className="relative w-6 h-6 flex items-center justify-center">
                <svg 
                    className="w-5 h-5 text-gold-accent group-hover:text-red-japanese transition-colors"
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                >
                    <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" 
                    />
                </svg>
            </div>

            {/* Texto del idioma actual con estilo japonés */}
            <div className="flex items-center gap-1">
                <span className="text-ivory text-sm font-semibold uppercase tracking-wider">
                    {language === 'es' ? 'ES' : 'EN'}
                </span>
                
                {/* Separador tipo japonés */}
                <span className="text-gold-accent text-xs">|</span>
                
                {/* Bandera o símbolo */}
                <span className="text-xs">
                    {language === 'es' ? '🇪🇸' : '🇺🇸'}
                </span>
            </div>

            {/* Círculo animado de fondo al hacer hover */}
            <motion.div
                className="absolute inset-0 bg-gradient-to-r from-red-japanese/0 via-red-japanese/20 to-gold-accent/0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                initial={false}
            />

            {/* Decoración tipo sello japonés */}
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-japanese rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-full h-full bg-gold-accent/50 rounded-full animate-ping" />
            </div>
        </motion.button>
    );
};

export default LanguageToggle;
