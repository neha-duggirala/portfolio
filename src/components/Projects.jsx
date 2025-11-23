import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
    const projects = [
        {
            title: "AI Powered Code Review Agent",
            description: "Autonomous agent for static and dynamic analysis on GitHub PRs. Summarizes code diffs, detects bugs, and suggests fixes using Google's LLMs.",
            tags: ["Python", "LLMs", "GitHub Actions", "CI/CD"],
            links: {
                github: "https://github.com/neha-duggirala" // Placeholder if specific repo not found
            }
        },
        {
            title: "100DaysOfMLCode",
            description: "A comprehensive collection of Machine Learning algorithms and projects implemented during the 100 Days of ML Code challenge.",
            tags: ["Jupyter Notebook", "Machine Learning", "Python"],
            links: {
                github: "https://github.com/neha-duggirala/100DaysOfMLCode"
            }
        },
        {
            title: "Virtual Yoga Instructor",
            description: "Real-time Human Pose Estimation using PoseNet to assist users in performing yoga asanas correctly.",
            tags: ["CSS", "JavaScript", "PoseNet", "Computer Vision"],
            links: {
                github: "https://github.com/neha-duggirala/Virtual-Yoga-Instructor"
            }
        },
        {
            title: "InvoiceCraft",
            description: "LLM-powered solution converting unstructured invoice data into structured JSON, reducing manual processing costs by 68%.",
            tags: ["LLM", "Python", "NLP", "Gen AI"],
            links: {
                // No public link, maybe just mention it's a work project or link to profile
                github: "https://github.com/neha-duggirala"
            }
        },
        {
            title: "EYBadge Metrics UI",
            description: "A dashboard for visualizing and tracking EY Badge metrics.",
            tags: ["JavaScript", "UI/UX", "Data Visualization"],
            links: {
                github: "https://github.com/neha-duggirala/EYBadge-Metrics-UI",
                demo: "https://neha-duggirala.github.io/EYBadge-Metrics-UI/"
            }
        }
    ];

    return (
        <section id="projects" className="py-20 bg-gray-900">
            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-16 text-center text-white"
                >
                    Featured Projects
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-blue-500/50 transition-all hover:shadow-lg hover:shadow-blue-500/10 group"
                        >
                            <div className="p-6 h-full flex flex-col">
                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-gray-400 mb-6 flex-grow text-sm leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tags.map((tag, i) => (
                                        <span key={i} className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded-md">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex space-x-4 mt-auto">
                                    {project.links.github && (
                                        <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white flex items-center space-x-2 text-sm">
                                            <FaGithub /> <span>Code</span>
                                        </a>
                                    )}
                                    {project.links.demo && (
                                        <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 flex items-center space-x-2 text-sm">
                                            <FaExternalLinkAlt /> <span>Live Demo</span>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
