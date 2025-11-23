import { motion } from 'framer-motion';

const Skills = () => {
    const skillCategories = [
        {
            title: "Languages",
            skills: ["Python", "SQL", "JavaScript", "HTML/CSS"]
        },
        {
            title: "AI & ML",
            skills: ["NLP", "Generative AI", "LangChain", "HuggingFace", "TensorFlow", "Keras", "OpenCV", "Scikit-learn"]
        },
        {
            title: "Frameworks & Tools",
            skills: ["FastAPI", "Streamlit", "Flask", "React", "Docker", "Git", "AWS", "Azure"]
        }
    ];

    return (
        <section id="skills" className="py-20 bg-gray-900/50">
            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-16 text-center text-white"
                >
                    Technical Skills
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-gray-800/50 rounded-xl p-8 border border-gray-700 hover:bg-gray-800 transition-colors"
                        >
                            <h3 className="text-xl font-bold text-blue-400 mb-6 text-center border-b border-gray-700 pb-4">
                                {category.title}
                            </h3>
                            <div className="flex flex-wrap justify-center gap-3">
                                {category.skills.map((skill, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1.5 bg-gray-700/50 text-gray-200 rounded-lg text-sm font-medium hover:bg-blue-500/20 hover:text-blue-300 transition-colors cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
