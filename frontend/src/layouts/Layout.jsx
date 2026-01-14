import { useState } from 'react';
import PropTypes from 'prop-types';
import Navbar from '../components/common/Navbar';
import SakuraAnimation from '../animations/SakuraAnimation';
import { FiGithub, FiTwitter, FiInstagram } from 'react-icons/fi';

const Layout = ({ children }) => {
    const [sakuraEnabled, setSakuraEnabled] = useState(true);

    return (
        <div className="min-h-screen bg-black-deep">
            <Navbar />

            {/* Sakura Animation */}
            <SakuraAnimation isActive={sakuraEnabled} petalCount={15} />

            {/* Sakura Toggle (subtle) */}
            <button
                onClick={() => setSakuraEnabled(!sakuraEnabled)}
                className="fixed top-24 right-6 z-50 text-xs text-ivory/50 hover:text-ivory transition-colors glassmorphism px-3 py-2 rounded-lg shadow-lg hover:shadow-red-japanese/20"
                aria-label="Toggle sakura animation"
            >
                🌸 {sakuraEnabled ? 'ON' : 'OFF'}
            </button>

            <main>{children}</main>

            {/* Footer */}
            <footer className="bg-black-deep/95 border-t border-ivory/10 py-12">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
                        {/* Brand */}
                        <div>
                            <div className="text-3xl font-serif-jp font-bold mb-4">
                                <span className="text-red-japanese">寿司</span>
                                <span className="text-ivory ml-2">侍</span>
                            </div>
                            <p className="text-ivory/60 text-sm">
                                Experiencia culinaria japonesa auténtica desde 1990
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-ivory font-bold mb-4">Enlaces Rápidos</h4>
                            <ul className="space-y-2 text-ivory/60 text-sm">
                                <li><a href="#menu" className="hover:text-red-japanese transition-colors">Menú</a></li>
                                <li><a href="#omakase" className="hover:text-red-japanese transition-colors">Omakase</a></li>
                                <li><a href="#tradition" className="hover:text-red-japanese transition-colors">Tradición</a></li>
                                <li><a href="#contact" className="hover:text-red-japanese transition-colors">Contacto</a></li>
                            </ul>
                        </div>

                        {/* Social */}
                        <div>
                            <h4 className="text-ivory font-bold mb-4">Síguenos</h4>
                            <div className="flex gap-4 justify-center md:justify-start">
                                <a href="#" className="text-ivory/60 hover:text-red-japanese transition-colors" aria-label="Instagram">
                                    <FiInstagram size={20} />
                                </a>
                                <a href="#" className="text-ivory/60 hover:text-red-japanese transition-colors" aria-label="Twitter">
                                    <FiTwitter size={20} />
                                </a>
                                <a href="#" className="text-ivory/60 hover:text-red-japanese transition-colors" aria-label="GitHub">
                                    <FiGithub size={20} />
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-8 border-t border-ivory/10 text-center text-ivory/50 text-sm">
                        <p>© 2026 Sushi Samurai. Todos los derechos reservados.</p>
                        <p className="mt-2 font-serif-jp">いらっしゃいませ</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

Layout.propTypes = {
    children: PropTypes.node.isRequired
};

export default Layout;
