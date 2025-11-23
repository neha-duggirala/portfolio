import { motion } from 'framer-motion';

const Experience = () => {
    const experiences = [
        {
            company: "Sberbank",
            role: "Data Scientist",
            period: "July 2025 - Present",
            description: [
                "Designed and developed a RAG application to assist HR and accounting teams, leveraging pgvector and LangChain.",
                "Built scalable REST endpoints using FastAPI for lightweight CRUD operations.",
                "Delivered a POC showcasing advanced AI integration within enterprise workflows."
            ]
        },
        {
            company: "Shell",
            role: "NLP Data Scientist",
            period: "Oct 2022 - July 2025",
            description: [
                "Built InvoiceCraft, an LLM-powered solution reducing manual processing costs by 68%.",
                "Designed a powerful search tool for M&A and CS using Microsoft rank API.",
                "Established an Azure deployment pipeline for Findr and managed stakeholder relationships."
            ]
        },
        {
            company: "Cardlytics",
            role: "Data Science Analyst",
            period: "Jul 2020 - Oct 2022",
            description: [
                "Developed a Streamlit application to identify and extract 98% from MasterCard brands.",
                "Built a character-level CNN model to classify 14,000+ merchant brand strings with 95% accuracy.",
                "Used clustering algorithms to effectively categorize 40% of complex bank transaction data."
            ]
        }
    ];

    return (
        <section id="experience" className="py-20 bg-gray-900/50">
            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-16 text-center text-white"
                >
                    Professional Experience
                </motion.h2>

                <div className="max-w-4xl mx-auto relative">
                    {/* Vertical Line */}
                    <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gray-700" />

                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className={`relative flex flex-col md:flex-row gap-8 mb-12 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                }`}
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-[-5px] md:left-1/2 transform md:-translate-x-1/2 w-3 h-3 bg-blue-500 rounded-full border-4 border-gray-900 z-10 mt-6" />

                            {/* Content Card */}
                            <div className="ml-8 md:ml-0 md:w-1/2">
                                <div className={`bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-blue-500/50 transition-colors ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                                    }`}>
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                                        <span className="text-sm text-blue-400 font-mono">{exp.period}</span>
                                    </div>
                                    <h4 className="text-lg text-gray-400 mb-4">{exp.company}</h4>
                                    <ul className="space-y-2">
                                        {exp.description.map((item, i) => (
                                            <li key={i} className="text-gray-300 text-sm flex items-start">
                                                <span className="mr-2 text-blue-500">•</span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Empty Space for alignment */}
                            <div className="hidden md:block md:w-1/2" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
