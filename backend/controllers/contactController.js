const submitContact = async (req, res) => {
    try {
        const { name, email, phone, message } = req.body;

        // Validation
        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: 'Name, email, and message are required'
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid email format'
            });
        }

        // In production, you would save to database
        // For now, just log it
        console.log('📬 New contact submission:');
        console.log(`Name: ${name}`);
        console.log(`Email: ${email}`);
        console.log(`Phone: ${phone || 'N/A'}`);
        console.log(`Message: ${message}`);
        console.log('---');

        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 500));

        res.status(200).json({
            success: true,
            message: 'ありがとうございます! Your message has been received. We will contact you soon.'
        });

    } catch (error) {
        console.error('Contact submission error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to submit contact form'
        });
    }
};

module.exports = {
    submitContact
};
