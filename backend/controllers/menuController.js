const menuItems = require('../data/menuData');

const getMenuItems = (req, res) => {
    try {
        let { category, search, sort, featured } = req.query;
        let filteredItems = [...menuItems];

        // Filter by Category
        if (category && category !== 'all') {
            filteredItems = filteredItems.filter(item =>
                item.category.toLowerCase() === category.toLowerCase()
            );
        }

        // Filter by Search Term
        if (search) {
            const searchLower = search.toLowerCase();
            filteredItems = filteredItems.filter(item =>
                item.name.toLowerCase().includes(searchLower) ||
                item.kanji.includes(search) ||
                item.description.toLowerCase().includes(searchLower) ||
                item.ingredients.some(ing => ing.toLowerCase().includes(searchLower))
            );
        }

        // Filter Featured
        if (featured === 'true') {
            filteredItems = filteredItems.filter(item => item.isChefSpecial);
        }

        // Sorting
        if (sort) {
            switch (sort) {
                case 'price_asc':
                    filteredItems.sort((a, b) => a.price - b.price);
                    break;
                case 'price_desc':
                    filteredItems.sort((a, b) => b.price - a.price);
                    break;
                case 'rating':
                    filteredItems.sort((a, b) => b.rating - a.rating);
                    break;
                case 'name':
                    filteredItems.sort((a, b) => a.name.localeCompare(b.name));
                    break;
                default:
                    break;
            }
        }

        // Simulate network delay for loading skeletons demo
        setTimeout(() => {
            res.status(200).json({
                success: true,
                count: filteredItems.length,
                data: filteredItems
            });
        }, 800);

    } catch (error) {
        console.error('Error fetching menu items:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching menu'
        });
    }
};

const getMenuItemById = (req, res) => {
    try {
        const item = menuItems.find(i => i.id === req.params.id);
        if (!item) {
            return res.status(404).json({ success: false, message: 'Item not found' });
        }
        res.status(200).json({ success: true, data: item });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

module.exports = {
    getMenuItems,
    getMenuItemById
};
