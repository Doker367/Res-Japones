import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

const Card = ({
    children,
    className = '',
    glassmorphism = false,
    hoverable = true,
    ...props
}) => {
    const baseStyles = 'rounded-lg overflow-hidden';
    const glassStyles = glassmorphism ? 'glassmorphism' : 'bg-black-deep bg-opacity-50 border border-ivory/10';

    const cardVariants = {
        rest: { y: 0, scale: 1 },
        hover: hoverable ? {
            y: -10,
            scale: 1.02,
            transition: { duration: 0.3, ease: 'easeOut' }
        } : {}
    };

    return (
        <motion.div
            className={`${baseStyles} ${glassStyles} ${className}`}
            variants={cardVariants}
            initial="rest"
            whileHover="hover"
            {...props}
        >
            {children}
        </motion.div>
    );
};

Card.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
    glassmorphism: PropTypes.bool,
    hoverable: PropTypes.bool
};

export default Card;
