import React from 'react';
import { motion } from 'framer-motion';

const brands = [
    { name: 'CATERPILLAR', logo: 'https://www.vectorlogo.zone/logos/caterpillar/caterpillar-ar21.svg' },
    { name: 'KOMATSU', logo: 'https://www.vectorlogo.zone/logos/komatsu/komatsu-ar21.svg' },
    { name: 'VOLVO', logo: 'https://www.vectorlogo.zone/logos/volvo/volvo-ar21.svg' },
    { name: 'HITACHI', logo: 'https://www.vectorlogo.zone/logos/hitachi/hitachi-ar21.svg' },
    { name: 'JCB', logo: 'https://www.vectorlogo.zone/logos/jcb/jcb-ar21.svg' },
    { name: 'CUMMINS', logo: 'https://www.vectorlogo.zone/logos/cummins/cummins-ar21.svg' },
];

export const BrandsMarquee: React.FC = () => {
    return (
        <div className="py-16 bg-muted/20 overflow-hidden border-y border-border/50">
            <div className="max-w-6xl mx-auto px-6 mb-12">
                <h2 className="text-3xl font-bold">
                    Trusted Support for Leading Brands
                </h2>
            </div>

            <div className="relative flex overflow-hidden">
                <motion.div
                    className="flex whitespace-nowrap hover:[animation-play-state:paused]"
                    animate={{
                        x: [0, -1920],
                    }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 40,
                            ease: "linear",
                        },
                    }}
                >
                    {/* Double the list for seamless looping */}
                    {[...brands, ...brands, ...brands].map((brand, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ scale: 1.05, y: -5 }}
                            className="flex items-center justify-center mx-6 px-10 py-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 shadow-sm hover:shadow-xl transition-all duration-300 grayscale hover:grayscale-0 cursor-pointer h-24 w-48"
                        >
                            <img
                                src={brand.logo}
                                alt={brand.name}
                                className="max-h-full max-w-full object-contain pointer-events-none"
                            />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};
