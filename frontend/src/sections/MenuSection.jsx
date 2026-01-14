import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import MenuCard from '../components/menu/MenuCard';
import MenuFilters from '../components/menu/MenuFilters';
import FullMenuPage from '../pages/FullMenuPage';
import { menuService } from '../services/api.js';
import { useInView } from 'react-intersection-observer';
import { fadeIn } from '../animations/scrollAnimations.js';

const LoadingSkeleton = () => (
    <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden h-[400px] animate-pulse">
        <div className="h-48 bg-white/10" />
        <div className="p-5 space-y-4">
            <div className="h-6 bg-white/10 rounded w-3/4" />
            <div className="h-4 bg-white/10 rounded w-1/2" />
            <div className="h-16 bg-white/10 rounded w-full" />
        </div>
    </div>
);

const MenuSection = () => {
    const { t } = useLanguage();
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showAll, setShowAll] = useState(false);
    const [showFullMenu, setShowFullMenu] = useState(false);
    const [params, setParams] = useState({
        category: 'all',
        search: '',
        sort: 'recommended'
    });

    const ITEMS_TO_SHOW = 15;
    const displayedItems = showAll ? items : items.slice(0, ITEMS_TO_SHOW);

    // Debounce search
    const [debouncedSearch, setDebouncedSearch] = useState('');
    useEffect(() => {
        const timer = setTimeout(() => setDebouncedSearch(params.search), 500);
        return () => clearTimeout(timer);
    }, [params.search]);

    // Fetch Items
    useEffect(() => {
        const fetchItems = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await menuService.getMenu({
                    category: params.category,
                    search: debouncedSearch,
                    sort: params.sort
                });
                
                if (response.success) {
                    setItems(response.data);
                } else {
                    setError('Error al cargar el menú');
                    setItems([]);
                }
            } catch (error) {
                console.error("Error al cargar el menú:", error);
                setError('No se pudo conectar con el servidor');
                setItems([]);
            } finally {
                setLoading(false);
            }
        };

        fetchItems();
    }, [params.category, debouncedSearch, params.sort]);

    // Handlers
    const handleCategoryChange = (cat) => {
        setParams(prev => ({ ...prev, category: cat }));
        setShowAll(false);
    };
    const handleSearchChange = (term) => {
        setParams(prev => ({ ...prev, search: term }));
        setShowAll(false);
    };
    const handleSortChange = (sort) => {
        setParams(prev => ({ ...prev, sort: sort }));
        setShowAll(false);
    };

    return (
        <section id="menu" className="py-24 bg-black-deep min-h-screen relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #f5f5f5 1px, transparent 0)', backgroundSize: '40px 40px' }}>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <motion.div
                    ref={ref}
                    className="text-center mb-16"
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                    variants={fadeIn}
                >
                    <h2 className="text-4xl md:text-6xl font-display text-ivory mb-4">
                        {t('menu.title')}
                    </h2>
                    <p className="text-ivory/70 text-lg max-w-2xl mx-auto">
                        {t('menu.subtitle')}
                    </p>
                </motion.div>

                {/* Filters */}
                <MenuFilters
                    currentCategory={params.category}
                    setCategory={handleCategoryChange}
                    searchTerm={params.search}
                    setSearchTerm={handleSearchChange}
                    sortBy={params.sort}
                    setSortBy={handleSortChange}
                />

                {/* Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
                >
                    <AnimatePresence mode="popLayout">
                        {loading ? (
                            // Skeletons
                            [...Array(8)].map((_, i) => (
                                <motion.div key={`skeleton-${i}`}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                >
                                    <LoadingSkeleton />
                                </motion.div>
                            ))
                        ) : error ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="col-span-full text-center py-20"
                            >
                                <div className="glassmorphism p-8 rounded-2xl max-w-2xl mx-auto">
                                    <p className="text-red-japanese text-2xl mb-4">⚠️ Error</p>
                                    <p className="text-ivory/70 mb-4">{error}</p>
                                    <button
                                        onClick={() => window.location.reload()}
                                        className="px-6 py-3 bg-red-japanese text-ivory rounded-lg hover:bg-red-japanese/80 transition-colors"
                                    >
                                        Reintentar
                                    </button>
                                </div>
                            </motion.div>
                        ) : displayedItems.length > 0 ? (
                            displayedItems.map((item) => (
                                <motion.div
                                    key={item.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <MenuCard item={item} />
                                </motion.div>
                            ))
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="col-span-full text-center py-20"
                            >
                                <p className="text-ivory/50 text-xl font-serif-jp">No se encontraron platillos</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>

                {/* Ver Más / Menú Completo Button */}
                {!loading && !error && items.length > ITEMS_TO_SHOW && (
                    <motion.div
                        className="mt-12 flex flex-col items-center gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <div className="flex flex-wrap gap-4 justify-center">
                            <button
                                onClick={() => setShowAll(!showAll)}
                                className="group relative px-6 py-3 bg-white/5 border-2 border-red-japanese/50 text-ivory rounded-full font-bold shadow-lg hover:bg-red-japanese/20 hover:shadow-red-japanese/50 transition-all duration-300"
                            >
                                <span className="flex items-center gap-2">
                                    <span className="font-serif-jp text-sm">{showAll ? '表示を減らす' : 'もっと見る'}</span>
                                    <span>{showAll ? t('menu.showLess') : t('menu.showMore')}</span>
                                    <span className="text-xl">{showAll ? '↑' : '↓'}</span>
                                </span>
                            </button>

                            <button
                                onClick={() => setShowFullMenu(true)}
                                className="group relative px-6 md:px-8 py-3 bg-gradient-to-r from-red-japanese to-red-japanese/80 text-ivory rounded-full font-bold shadow-lg hover:shadow-red-japanese/50 transition-all duration-300 overflow-hidden"
                            >
                                <span className="relative z-10 flex items-center gap-2 text-sm md:text-base">
                                    <span className="font-serif-jp text-base md:text-lg">お品書き</span>
                                    <span>{t('menu.viewFullMenu')}</span>
                                    <span className="text-xl">📖</span>
                                </span>
                                <div className="absolute inset-0 bg-white/20 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            </button>
                        </div>

                        {!showAll && (
                            <p className="text-ivory/50 text-sm">
                                Mostrando {ITEMS_TO_SHOW} de {items.length} platillos
                            </p>
                        )}
                    </motion.div>
                )}

                {/* Footer Note */}
                {!loading && displayedItems.length > 0 && (
                    <div className="mt-16 text-center">
                        <p className="text-ivory/30 text-sm font-serif-jp">
                            * Precios e ingredientes sujetos a disponibilidad
                        </p>
                    </div>
                )}
            </div>

            {/* Full Menu Modal */}
            <AnimatePresence>
                {showFullMenu && (
                    <FullMenuPage isOpen={showFullMenu} onClose={() => setShowFullMenu(false)} />
                )}
            </AnimatePresence>
        </section>
    );
};

export default MenuSection;
