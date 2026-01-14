import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

const Button = ({
    children,
    variant = 'primary',
    onClick,
    type = 'button',
    className = '',
    disabled = false,
    ...props
}) => {
    const baseStyles = 'px-8 py-3 rounded-sm font-medium transition-all duration-300 relative overflow-hidden katana-slash';

    const variants = {
        primary: 'bg-red-japanese text-ivory hover:bg-opacity-90 hover:shadow-lg hover:shadow-red-japanese/30',
        secondary: 'bg-transparent border-2 border-red-japanese text-red-japanese hover:bg-red-japanese hover:text-ivory',
        ghost: 'bg-transparent text-ivory hover:text-red-japanese'
    };

    const buttonVariants = {
        rest: { scale: 1 },
        hover: { scale: 1.05 },
        tap: { scale: 0.95 }
    };

    return (
        <motion.button
            className={`${baseStyles} ${variants[variant]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={onClick}
            type={type}
            disabled={disabled}
            variants={buttonVariants}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            {...props}
        >
            {children}
        </motion.button>
    );
};

Button.propTypes = {
    children: PropTypes.node.isRequired,
    variant: PropTypes.oneOf(['primary', 'secondary', 'ghost']),
    onClick: PropTypes.func,
    type: PropTypes.string,
    className: PropTypes.string,
    disabled: PropTypes.bool
};

export default Button;
