import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code, Palette, Zap, Users } from 'lucide-react';
import { FaRobot } from 'react-icons/fa';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const skills = [
  { name: 'React', level: 85, icon: Code, color: 'primary' },
  { name: 'JavaScript', level: 90, icon: Code, color: 'secondary' },
  { name: 'AI Tools', level: 75, icon: FaRobot, color: 'accent' },
  { name: 'DSA', level: 60, icon: Zap, color: 'primary' },
];


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="portfolio-section bg-background-secondary">
      <div className="portfolio-container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2 variants={itemVariants} className="section-title">
            About Me
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* About Text */}
            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-lg text-foreground-muted leading-relaxed">
               I’m an aspiring MERN stack developer 💻 with a strong base in DSA ⚡ and a passion for solving problems.
Currently, I’m exploring AI tools 🤖 to craft smarter and more impactful solutions.
I believe in clean code, creative design, and continuous learning 🚀.
Beyond coding, I love diving into new technologies and staying curious about the future of web development.
              </p>

              <motion.div 
                className="flex flex-wrap gap-4 mt-8"
                variants={itemVariants}
              >
                {['DSA', 'C++', 'JavaScript', 'React', 'Node.js', 'AI Tools'].map((tech) => (
                  <motion.span
                    key={tech}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="px-4 py-2 bg-card border border-border rounded-full text-sm font-medium hover:border-primary transition-colors"
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>

            {/* Skills */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground mb-8">Skills & Expertise</h3>
              
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  className="space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <skill.icon size={20} className="text-primary" />
                    <span className="font-medium text-foreground">{skill.name}</span>
                    <span className="text-sm text-foreground-muted ml-auto">{skill.level}%</span>
                  </div>
                  
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                      transition={{ duration: 1, delay: index * 0.2 + 0.5 }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;