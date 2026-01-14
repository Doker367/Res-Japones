import { motion } from 'framer-motion';
import { FiHeart, FiInfo } from 'react-icons/fi';
import { useState } from 'react';

const MenuCard = ({ item }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isFavorite, setIsFavorite] = useState(false);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden shadow-lg hover:shadow-red-japanese/20 hover:border-red-japanese/50 transition-all"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Image Container */}
            <div className="relative h-48 overflow-hidden">
                <motion.img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                />

                {/* Overlay Gradient */}
                {/* <div className="absolute inset-0 bg-gradient-to-t from-black-deep/80 to-transparent opacity-60" /> */}

                {/* Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                    {item.isChefSpecial && (
                        <span className="px-2 py-1 bg-gold-accent text-black-deep text-xs font-bold rounded uppercase tracking-wider">
                            Chef's Choice
                        </span>
                    )}
                    {item.isSpicy && (
                        <span className="px-2 py-1 bg-red-japanese text-ivory text-xs font-bold rounded uppercase tracking-wider">
                            Spicy
                        </span>
                    )}
                </div>

                {/* Favorite Button */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsFavorite(!isFavorite);
                    }}
                    className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${isFavorite ? 'bg-red-japanese text-ivory' : 'bg-black/30 text-ivory hover:bg-red-japanese'
                        }`}
                >
                    <motion.div
                        whileTap={{ scale: 0.8 }}
                        animate={isFavorite ? { scale: [1, 1.2, 1] } : {}}
                    >
                        <FiHeart className={isFavorite ? 'fill-current' : ''} />
                    </motion.div>
                </button>
            </div>

            {/* Content */}
            <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h3 className="text-xl font-serif-jp text-ivory group-hover:text-red-japanese transition-colors">
                            {item.name}
                        </h3>
                        <p className="text-sm text-ivory/50 font-serif-jp tracking-wider">{item.kanji}</p>
                    </div>
                    <span className="text-lg font-bold text-gold-accent">
                        ${item.price}
                    </span>
                </div>

                <p className="text-ivory/70 text-sm mb-4 line-clamp-2">
                    {item.description}
                </p>

                {/* Footer / Ingredients */}
                <div className="flex justify-between items-center border-t border-white/10 pt-4 mt-auto">
                    <div className="flex gap-2">
                        {item.allergens?.slice(0, 3).map((allergen, idx) => (
                            <span key={idx} className="text-[10px] uppercase tracking-wider text-ivory/40 border border-white/10 px-1.5 py-0.5 rounded">
                                {allergen}
                            </span>
                        ))}
                    </div>

                    {/* Tooltip Trigger (Visual only for now) */}
                    <div className="relative group/tooltip">
                        <FiInfo className="text-ivory/40 hover:text-red-japanese cursor-pointer transition-colors" />
                        <div className="absolute bottom-full right-0 mb-2 w-48 p-2 bg-black-deep border border-white/10 rounded shadow-xl text-xs text-ivory/80 opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none z-10 hidden group-hover/tooltip:block">
                            <p className="font-bold text-gold-accent mb-1">Ingredientes:</p>
                            <p>{item.ingredients?.join(', ')}</p>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default MenuCard;
