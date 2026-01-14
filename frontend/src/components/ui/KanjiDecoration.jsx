import { motion } from 'framer-motion';
import { floatAnimation } from '../../animations/scrollAnimations';
import PropTypes from 'prop-types';

const KanjiDecoration = ({
    text,
    className = '',
    position = 'center',
    animate = true,
    ...props
}) => {
    const positionStyles = {
        center: 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2',
        'top-left': 'left-0 top-0',
        'top-right': 'right-0 top-0',
        'bottom-left': 'left-0 bottom-0',
        'bottom-right': 'right-0 bottom-0'
    };

    return (
        <motion.div
            className={`absolute kanji-decoration text-8xl md:text-9xl lg:text-[12rem] ${positionStyles[position]} ${className}`}
            {...(animate ? floatAnimation : {})}
            {...props}
        >
            {text}
        </motion.div>
    );
};

KanjiDecoration.propTypes = {
    text: PropTypes.string.isRequired,
    className: PropTypes.string,
    position: PropTypes.oneOf(['center', 'top-left', 'top-right', 'bottom-left', 'bottom-right']),
    animate: PropTypes.bool
};

export default KanjiDecoration;
