import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Info } from 'lucide-react';

const Modal = ({ isOpen, onClose, title, children }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                        {/* Modal Content */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-md bg-black-900 border border-gold-500/30 rounded-2xl p-6 shadow-[0_0_50px_rgba(212,165,35,0.1)]"
                        >
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 text-gray-500 hover:text-gold-400 transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <div className="flex flex-col items-center text-center">
                                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-500 mb-4">
                                    <Info className="w-6 h-6" />
                                </div>

                                <h3 className="text-xl font-serif font-bold text-white mb-2">
                                    {title}
                                </h3>

                                <div className="text-gray-400 text-sm leading-relaxed">
                                    {children}
                                </div>

                                <button
                                    onClick={onClose}
                                    className="mt-6 w-full py-3 bg-gold-500 text-black font-bold rounded-xl hover:bg-gold-400 transition-colors"
                                >
                                    Got it
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default Modal;
