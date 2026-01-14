// Mock reviews data
const mockReviews = [
    {
        id: 1,
        name: 'María González',
        rating: 5,
        comment: 'Una experiencia culinaria extraordinaria. El omakase fue increíble, cada pieza de sushi era una obra de arte.',
        date: '2026-01-10'
    },
    {
        id: 2,
        name: 'Carlos Mendoza',
        rating: 5,
        comment: 'El mejor restaurante japonés de la ciudad. La atención al detalle es impecable y el ambiente es muy auténtico.',
        date: '2026-01-08'
    },
    {
        id: 3,
        name: 'Ana Ruiz',
        rating: 5,
        comment: 'Los platillos son exquisitos y el chef realmente domina su arte. ¡Altamente recomendado!',
        date: '2026-01-05'
    },
    {
        id: 4,
        name: 'Roberto Sánchez',
        rating: 5,
        comment: 'Una joya escondida. El ramen es el mejor que he probado fuera de Japón.',
        date: '2026-01-03'
    },
    {
        id: 5,
        name: 'Laura Torres',
        rating: 5,
        comment: 'Ambiente elegante y minimalista. La comida es simplemente perfecta. Una experiencia única.',
        date: '2025-12-28'
    }
];

const getReviews = async (req, res) => {
    try {
        // In production, fetch from database
        // For now, return mock data
        res.status(200).json({
            success: true,
            data: mockReviews
        });
    } catch (error) {
        console.error('Get reviews error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch reviews'
        });
    }
};

module.exports = {
    getReviews
};
