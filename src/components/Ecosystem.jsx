import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, RefreshCw } from 'lucide-react';

const Ecosystem = () => {
    return (
        <section className="py-24 px-4 relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
                            The <span className="text-gradient-gold">Golden Cycle</span>
                        </h2>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            Our ecosystem is designed to create a sustainable loop of value creation.
                            We combine advanced AI technology with the timeless value of gold.
                        </p>

                        <div className="space-y-6">
                            {[
                                { title: "AI Trading", desc: "Professional bots trade gold markets 24/7." },
                                { title: "Profit Generation", desc: "Trading yields generate consistent cash flow." },
                                { title: "Value Distribution", desc: "Profits pay staking rewards and buy real gold." },
                                { title: "Asset Backing", desc: "Gold reserves grow, increasing token stability." }
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-start gap-4">
                                    <div className="w-6 h-6 rounded-full bg-gold-500 flex items-center justify-center text-black font-bold text-xs mt-1">
                                        {idx + 1}
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold">{item.title}</h4>
                                        <p className="text-gray-500 text-sm">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="relative aspect-square max-w-md mx-auto">
                            {/* Central Glowing Orb */}
                            <div className="absolute inset-0 bg-gold-500/5 rounded-full blur-3xl" />

                            {/* Circular Flow Visualization */}
                            <div className="relative w-full h-full border border-gold-500/20 rounded-full flex items-center justify-center animate-[spin_20s_linear_infinite]">
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-gold-500 rounded-full shadow-[0_0_15px_#D4A523]" />
                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-4 h-4 bg-gold-500 rounded-full shadow-[0_0_15px_#D4A523]" />
                                <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-gold-500 rounded-full shadow-[0_0_15px_#D4A523]" />
                                <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-gold-500 rounded-full shadow-[0_0_15px_#D4A523]" />
                            </div>

                            {/* Center Content */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center p-8 bg-black-900/80 backdrop-blur-sm rounded-full border border-gold-500/30">
                                    <h3 className="text-3xl font-serif font-bold text-gold-400">GLX</h3>
                                    <p className="text-xs text-gray-400 mt-1">Ecosystem</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Ecosystem;
