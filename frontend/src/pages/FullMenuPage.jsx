import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import MenuCard from '../components/menu/MenuCard';
import { menuService } from '../services/api';

const FullMenuPage = ({ isOpen, onClose }) => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(0);
    const [selectedCategory, setSelectedCategory] = useState('all');

    const ITEMS_PER_PAGE = 12;

    useEffect(() => {
        if (isOpen) {
            loadMenu();
        }
    }, [isOpen, selectedCategory]);

    const loadMenu = async () => {
        setLoading(true);
        try {
            const response = await menuService.getMenu({ category: selectedCategory });
            if (response.success) {
                setItems(response.data);
                setCurrentPage(0);
            }
        } catch (error) {
            console.error('Error loading menu:', error);
        } finally {
            setLoading(false);
        }
    };

    const totalPages = Math.ceil(items.length / ITEMS_PER_PAGE);
    const startIndex = currentPage * ITEMS_PER_PAGE;
    const currentItems = items.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const categories = [
        { id: 'all', label: 'Todos', kanji: '全て' },
        { id: 'sushi', label: 'Sushi', kanji: '寿司' },
        { id: 'ramen', label: 'Ramen', kanji: 'ラーメン' },
        { id: 'sashimi', label: 'Sashimi', kanji: '刺身' },
        { id: 'tempura', label: 'Tempura', kanji: '天ぷら' },
        { id: 'yakitori', label: 'Yakitori', kanji: '焼き鳥' },
        { id: 'donburi', label: 'Donburi', kanji: '丼' },
        { id: 'appetizers', label: 'Entrantes', kanji: '前菜' },
    ];

    if (!isOpen) return null;

    return (
        <motion.div
            className="fixed inset-0 z-[100] bg-black-deep/95 backdrop-blur-sm overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="min-h-screen py-8 px-4">
                {/* Header - Estilo Carta Japonesa */}
                <div className="max-w-7xl mx-auto mb-8">
                    <motion.div
                        className="relative bg-gradient-to-br from-red-japanese/20 to-black-deep border-4 border-red-japanese/30 rounded-lg p-8 shadow-2xl"
                        initial={{ y: -50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-ivory/70 hover:text-red-japanese transition-colors p-2"
                        >
                            <FiX size={28} />
                        </button>

                        {/* Title */}
                        <div className="text-center mb-6">
                            <h1 className="text-6xl font-serif-jp text-red-japanese mb-2">
                                お品書き
                            </h1>
                            <h2 className="text-3xl text-ivory font-display">
                                Menú Completo
                            </h2>
                            <div className="mt-4 flex items-center justify-center gap-4">
                                <div className="h-px bg-red-japanese/30 flex-1 max-w-xs"></div>
                                <span className="text-red-japanese text-2xl">✦</span>
                                <div className="h-px bg-red-japanese/30 flex-1 max-w-xs"></div>
                            </div>
                        </div>

                        {/* Categories - Estilo Tabs Japonés */}
                        <div className="flex flex-wrap justify-center gap-3">
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setSelectedCategory(cat.id)}
                                    className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                                        selectedCategory === cat.id
                                            ? 'bg-red-japanese text-ivory shadow-lg shadow-red-japanese/50 scale-105'
                                            : 'bg-white/5 text-ivory/60 hover:bg-white/10'
                                    }`}
                                >
                                    <div className="flex flex-col items-center">
                                        <span className="text-lg font-serif-jp">{cat.kanji}</span>
                                        <span className="text-xs">{cat.label}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Menu Grid - Estilo Carta */}
                <div className="max-w-7xl mx-auto">
                    <AnimatePresence mode="wait">
                        {loading ? (
                            <motion.div
                                key="loading"
                                className="text-center py-20"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <div className="text-4xl font-serif-jp text-red-japanese animate-pulse">
                                    読み込み中...
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key={`page-${currentPage}`}
                                initial={{ opacity: 0, x: 100 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                transition={{ duration: 0.3 }}
                            >
                                {/* Page Number Display - Estilo Japonés */}
                                <div className="text-center mb-6">
                                    <div className="inline-block bg-red-japanese/20 border-2 border-red-japanese/40 rounded-full px-6 py-2">
                                        <span className="text-ivory font-serif-jp text-lg">
                                            {currentPage + 1} / {totalPages} ページ
                                        </span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                    {currentItems.map((item, index) => (
                                        <motion.div
                                            key={item.id}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: index * 0.05 }}
                                        >
                                            <MenuCard item={item} />
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Pagination Controls - Estilo Carta Japonesa */}
                                <div className="mt-12 flex items-center justify-center gap-8">
                                    <button
                                        onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
                                        disabled={currentPage === 0}
                                        className={`group flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 ${
                                            currentPage === 0
                                                ? 'bg-white/5 text-ivory/30 cursor-not-allowed'
                                                : 'bg-red-japanese/20 text-ivory hover:bg-red-japanese/40 shadow-lg'
                                        }`}
                                    >
                                        <FiChevronLeft className="text-2xl" />
                                        <span className="font-serif-jp">前のページ</span>
                                    </button>

                                    {/* Page Dots */}
                                    <div className="flex gap-2">
                                        {[...Array(totalPages)].map((_, i) => (
                                            <button
                                                key={i}
                                                onClick={() => setCurrentPage(i)}
                                                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                                    i === currentPage
                                                        ? 'bg-red-japanese w-8'
                                                        : 'bg-white/20 hover:bg-white/40'
                                                }`}
                                            />
                                        ))}
                                    </div>

                                    <button
                                        onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
                                        disabled={currentPage === totalPages - 1}
                                        className={`group flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 ${
                                            currentPage === totalPages - 1
                                                ? 'bg-white/5 text-ivory/30 cursor-not-allowed'
                                                : 'bg-red-japanese/20 text-ivory hover:bg-red-japanese/40 shadow-lg'
                                        }`}
                                    >
                                        <span className="font-serif-jp">次のページ</span>
                                        <FiChevronRight className="text-2xl" />
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    );
};

export default FullMenuPage;
