


import { motion, AnimatePresence } from 'framer-motion';
import React from 'react';

const Modal = ({ show, onClose, children }: { show: boolean, onClose: () => void, children: any }) => {
    const callClose = (e: React.MouseEvent) => {
        e.stopPropagation()
        onClose()
    }
    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    className="fixed top-0 left-0 w-[100vw] h-[100vh] flex items-center justify-center bg-back-dark/[0.95] z-[2000]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={callClose}
                >
                    <motion.div
                        className="bg-back-dark rounded-md w-full max-w-md shadow-md shadow-front-light/20 relative mx-4 my-1 border-[1px] border-front-light/20 overflow-hidden opacity-100 "
                        initial={{ bottom: '-100%' }}
                        animate={{ bottom: 0 }}
                        exit={{ bottom: '-100%' }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {children}
                        <button
                            onClick={callClose}
                            className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
                        >
                            ✕
                        </button>
                    </motion.div>
                </motion.div>
            )
            }
        </AnimatePresence >
    );
};

export default Modal;
