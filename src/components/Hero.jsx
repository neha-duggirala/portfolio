import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaKaggle, FaEnvelope } from 'react-icons/fa';

const Hero = () => {
    return (
        <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 text-center z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-xl md:text-2xl text-blue-400 font-medium mb-4">Hello, I'm</h2>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                        Neha Duggirala
                    </h1>
                    <h3 className="text-2xl md:text-3xl text-gray-400 mb-8">
                        Data Scientist <span className="text-gray-600">|</span> Gen AI Enthusiast
                    </h3>

                    <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg leading-relaxed">
                        Building intelligent systems with a focus on NLP, Generative AI, and Autonomous Agents.
                        Currently driving AI innovation at Sberbank.
                    </p>

                    <div className="flex justify-center space-x-6">
                        <SocialLink href="https://www.linkedin.com/in/neha-duggirala/" icon={<FaLinkedin />} label="LinkedIn" />
                        <SocialLink href="https://github.com/neha-duggirala" icon={<FaGithub />} label="GitHub" />
                        <SocialLink href="https://www.kaggle.com/neha99" icon={<FaKaggle />} label="Kaggle" />
                        <SocialLink href="mailto:nsm.duggirala@gmail.com" icon={<FaEnvelope />} label="Email" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

const SocialLink = ({ href, icon, label }) => (
    <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="p-4 bg-gray-800/50 hover:bg-gray-700/50 rounded-full text-gray-300 hover:text-white transition-colors border border-gray-700/50 hover:border-blue-500/30 backdrop-blur-sm"
        aria-label={label}
    >
        <span className="text-xl">{icon}</span>
    </motion.a>
);

export default Hero;
