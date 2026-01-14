import { motion } from 'framer-motion';
import { FiSearch, FiFilter } from 'react-icons/fi';
import { useLanguage } from '../../contexts/LanguageContext';

const MenuFilters = ({ currentCategory, setCategory, searchTerm, setSearchTerm, sortBy, setSortBy }) => {
    const { t } = useLanguage();

    const categories = [
        { id: 'all', kanji: '全て' },
        { id: 'sushi', kanji: '寿司' },
        { id: 'ramen', kanji: 'ラーメン' },
        { id: 'sashimi', kanji: '刺身' },
        { id: 'tempura', kanji: '天ぷら' },
        { id: 'yakitori', kanji: '焼き鳥' },
        { id: 'donburi', kanji: '丼' },
        { id: 'appetizers', kanji: '前菜' },
        { id: 'omakase', kanji: 'お任せ' },
    ];

    const sortOptions = [
        { value: 'recommended' },
        { value: 'price_asc' },
        { value: 'price_desc' },
        { value: 'rating' },
    ];
    return (
        <div className="mb-12 space-y-6">
            {/* Search and Sort Row */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
                {/* Search Bar */}
                <div className="relative w-full sm:flex-1 md:max-w-md group">
                    <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/40 group-focus-within:text-red-japanese transition-colors" />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder={t('menu.searchPlaceholder')}
                        className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-6 text-ivory placeholder-ivory/30 focus:outline-none focus:border-red-japanese/50 focus:bg-white/10 transition-all text-sm md:text-base"
                    />
                </div>

                {/* Sort Dropdown */}
                <div className="relative w-full sm:w-auto sm:min-w-[200px]">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                        <FiFilter className="text-ivory/40" />
                    </div>
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="w-full appearance-none bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-10 text-ivory focus:outline-none focus:border-red-japanese/50 focus:bg-white/10 cursor-pointer transition-all text-sm md:text-base"
                    >
                        {sortOptions.map(option => (
                            <option key={option.value} value={option.value} className="bg-black-deep text-ivory">
                                {t(`menu.sort.${option.value}`)}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Categories Tabs */}
            <div className="flex flex-wrap justify-center gap-2 md:gap-3 border-b border-white/10 pb-4">
                {categories.map((category) => (
                    <button
                        key={category.id}
                        onClick={() => setCategory(category.id)}
                        className={`relative px-3 py-2 md:px-4 md:py-2 text-xs md:text-base transition-colors ${currentCategory === category.id ? 'text-red-japanese font-bold' : 'text-ivory/60 hover:text-ivory'
                            }`}
                    >
                        <span className="relative z-10 flex flex-col items-center">
                            <span className="font-serif-jp text-base md:text-lg leading-none mb-1 opacity-50">{category.kanji}</span>
                            <span>{t(`menu.categories.${category.id}`)}</span>
                        </span>

                        {currentCategory === category.id && (
                            <motion.div
                                layoutId="activeTab"
                                className="absolute inset-0 bg-white/5 rounded-lg border border-white/5"
                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                            />
                        )}

                        {currentCategory === category.id && (
                            <motion.div
                                layoutId="activeUnderline"
                                className="absolute bottom-[-17px] left-0 right-0 h-0.5 bg-red-japanese shadow-[0_0_10px_rgba(193,18,31,0.5)]"
                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                            />
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default MenuFilters;
