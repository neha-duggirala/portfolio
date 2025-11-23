import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaKaggle } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-gray-900">
            <div className="container mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-2xl mx-auto"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white">Get In Touch</h2>
                    <p className="text-gray-400 text-lg mb-12">
                        I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
                        Feel free to reach out!
                    </p>

                    <a
                        href="mailto:nsm.duggirala@gmail.com"
                        className="inline-block px-8 py-4 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-colors shadow-lg hover:shadow-blue-600/30 mb-16"
                    >
                        Say Hello
                    </a>

                    <div className="border-t border-gray-800 pt-8 mt-8">
                        <div className="flex justify-center space-x-8 mb-8">
                            <SocialIcon href="https://www.linkedin.com/in/neha-duggirala/" icon={<FaLinkedin />} />
                            <SocialIcon href="https://github.com/neha-duggirala" icon={<FaGithub />} />
                            <SocialIcon href="https://www.kaggle.com/neha99" icon={<FaKaggle />} />
                            <SocialIcon href="mailto:nsm.duggirala@gmail.com" icon={<FaEnvelope />} />
                        </div>
                        <p className="text-gray-600 text-sm">
                            © {new Date().getFullYear()} Neha Duggirala. All rights reserved.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

const SocialIcon = ({ href, icon }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-400 hover:text-white text-2xl transition-colors"
    >
        {icon}
    </a>
);

export default Contact;
