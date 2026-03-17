import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Coins, Bot, TrendingUp } from 'lucide-react';

const features = [
    {
        icon: <ShieldCheck className="w-8 h-8" />,
        title: "1:1 Gold Backed",
        description: "Every GLX token is fully backed by physical gold reserves, ensuring stability and tangible value."
    },
    {
        icon: <Coins className="w-8 h-8" />,
        title: "Staking & Farming",
        description: "Earn passive income by staking your GLX tokens. Participate in high-yield farming pools."
    },
    {
        icon: <Bot className="w-8 h-8" />,
        title: "AI Trading Bot",
        description: "Access our professional gold trading bot powered by advanced AI algorithms for consistent returns."
    },
    {
        icon: <TrendingUp className="w-8 h-8" />,
        title: "Real Yield",
        description: "Profits from AI trading generate real cash flow to buy back gold and distribute rewards."
    }
];

const Features = () => {
    return (
        <section className="py-24 px-4 bg-black-900/50">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
                        <span className="text-gradient-gold">Premium Features</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Designed for the modern investor who demands security, transparency, and performance.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="p-6 rounded-2xl bg-black-800 border border-white/5 hover:border-gold-500/30 transition-colors group"
                        >
                            <div className="w-14 h-14 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-500 mb-6 group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white group-hover:text-gold-400 transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
