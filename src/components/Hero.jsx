import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = ({ onAction }) => {
    return (
        <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full border border-gold-500/30 bg-gold-500/10 text-gold-400 text-sm font-medium mb-6 tracking-wider uppercase">
                        Coming Soon
                    </span>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-tight">
                        The Future of <br />
                        <span className="text-gradient-gold">Digital Gold</span>
                    </h1>

                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                        Experience the stability of gold with the speed of crypto.
                        <strong className="text-gold-400"> GLX (Gold Liquidity Exchange)</strong> connects real-world assets with advanced AI trading.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button
                            onClick={onAction}
                            className="group relative px-8 py-4 bg-gold-500 text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(212,165,35,0.4)] cursor-pointer"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                Join Waitlist <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        </button>

                        <button
                            onClick={onAction}
                            className="px-8 py-4 border border-gold-500/30 text-gold-400 font-medium rounded-full hover:bg-gold-500/5 transition-colors cursor-pointer"
                        >
                            Learn More
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
