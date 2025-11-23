import { motion } from 'framer-motion';

const About = () => {
    const interests = [
        "Natural Language Processing",
        "Generative AI",
        "Autonomous Agents",
        "Model Context Protocol (MCP)",
        "Deep Learning",
        "System Design"
    ];

    return (
        <section id="about" className="py-20 bg-gray-900">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        About Me
                    </h2>

                    <div className="bg-gray-800/50 rounded-2xl p-8 border border-gray-700 backdrop-blur-sm">
                        <p className="text-gray-300 text-lg leading-relaxed mb-6">
                            I am a passionate Data Scientist with over 5 years of experience in building scalable AI solutions.
                            My journey has taken me from analyzing complex transaction data at Cardlytics to revolutionizing enterprise workflows with Gen AI at Shell and Sberbank.
                        </p>
                        <p className="text-gray-300 text-lg leading-relaxed mb-8">
                            I thrive on solving challenging problems using cutting-edge technologies. Whether it's designing RAG applications,
                            optimizing deep learning models, or building autonomous agents, I am always eager to push the boundaries of what's possible with AI.
                        </p>

                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-white mb-4">Core Interests</h3>
                            <div className="flex flex-wrap gap-3">
                                {interests.map((interest, index) => (
                                    <span
                                        key={index}
                                        className="px-4 py-2 bg-blue-500/10 text-blue-400 rounded-full text-sm font-medium border border-blue-500/20"
                                    >
                                        {interest}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center space-x-2 text-gray-400 italic">
                            <span className="text-2xl">🌱</span>
                            <span>Fun fact: I'm a proud vegan!</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
