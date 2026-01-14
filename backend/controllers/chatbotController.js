// Chatbot responses with Japanese personality
const responses = {
    greeting: [
        'いらっしゃいませ! Welcome to our restaurant. How may I assist you today?',
        'こんにちは! Hello! I am here to help you. What would you like to know?',
        'ようこそ! Welcome! How can I help you today?'
    ],
    menu: {
        general: 'Our menu features authentic Japanese cuisine including 寿司 (Sushi), ラーメン (Ramen), 刺身 (Sashimi), and 天ぷら (Tempura). What would you like to know more about?',
        sushi: '寿司 Our sushi is prepared fresh daily by our master chef. We offer nigiri, maki rolls, and specialty creations. Each piece is crafted with premium ingredients.',
        ramen: 'ラーメン Our ramen features rich, slow-cooked broth simmered for 18 hours. Choose from shoyu, miso, or tonkotsu styles.',
        sashimi: '刺身 Fresh sashimi prepared from the finest cuts of fish, served traditionally with wasabi and soy sauce.',
        tempura: '天ぷら Light and crispy tempura made with seasonal vegetables and seafood. Served with tentsuyu dipping sauce.'
    },
    omakase: 'おまかせ Omakase means "I leave it up to you" - our chef\'s special tasting menu. This is a premium experience featuring 12 courses of the finest seasonal ingredients. 本日のおすすめは特別です! (Today\'s recommendation is special!)',
    hours: 'We are open Tuesday to Sunday:\n- Lunch: 12:00 PM - 3:00 PM\n- Dinner: 6:00 PM - 10:00 PM\nClosed on Mondays.',
    location: 'We are located in the heart of the city. You can find our exact address and map in the Location section of our website.',
    reservation: 'For reservations, please contact us at:\n📞 Phone: +1 (555) 123-4567\n📧 Email: reservations@restaurant.com\n\nFor omakase experiences, we recommend booking at least 48 hours in advance.',
    thanks: 'どういたしまして! You are welcome! Is there anything else I can help you with?',
    default: 'I apologize, but I did not quite understand. I can help you with:\n- Menu information\n- Hours and location\n- Reservations\n- Omakase recommendations\n\nWhat would you like to know?'
};

const detectIntent = (message) => {
    const lowerMessage = message.toLowerCase();

    // Greeting patterns
    if (/(hello|hi|hey|hola|konnichiwa|こんにちは)/i.test(lowerMessage)) {
        return 'greeting';
    }

    // Menu patterns
    if (/(menu|food|dish|eat|recommendation|recommend|おすすめ)/i.test(lowerMessage)) {
        if (/(sushi|寿司)/i.test(lowerMessage)) return 'menu.sushi';
        if (/(ramen|ラーメン)/i.test(lowerMessage)) return 'menu.ramen';
        if (/(sashimi|刺身)/i.test(lowerMessage)) return 'menu.sashimi';
        if (/(tempura|天ぷら)/i.test(lowerMessage)) return 'menu.tempura';
        return 'menu.general';
    }

    // Omakase patterns
    if (/(omakase|おまかせ|chef.*special|tasting.*menu)/i.test(lowerMessage)) {
        return 'omakase';
    }

    // Hours patterns
    if (/(hour|open|close|time|when|horario)/i.test(lowerMessage)) {
        return 'hours';
    }

    // Location patterns
    if (/(location|address|where|ubicación|dirección)/i.test(lowerMessage)) {
        return 'location';
    }

    // Reservation patterns
    if (/(reserv|book|tabla|cita)/i.test(lowerMessage)) {
        return 'reservation';
    }

    // Thanks patterns
    if (/(thank|gracias|arigato|ありがとう)/i.test(lowerMessage)) {
        return 'thanks';
    }

    return 'default';
};

const getResponse = (intent) => {
    if (Array.isArray(responses[intent])) {
        return responses[intent][Math.floor(Math.random() * responses[intent].length)];
    }

    // Handle nested intents
    if (intent.includes('.')) {
        const parts = intent.split('.');
        return responses[parts[0]][parts[1]];
    }

    return responses[intent] || responses.default;
};

const handleMessage = async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || typeof message !== 'string') {
            return res.status(400).json({
                success: false,
                message: 'Invalid message'
            });
        }

        // Detect intent and get response
        const intent = detectIntent(message);
        const response = getResponse(intent);

        // Simulate thinking delay for more natural experience
        await new Promise(resolve => setTimeout(resolve, 800));

        res.status(200).json({
            success: true,
            response: response,
            intent: intent // For debugging
        });

    } catch (error) {
        console.error('Chatbot error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to process message'
        });
    }
};

module.exports = {
    handleMessage
};
