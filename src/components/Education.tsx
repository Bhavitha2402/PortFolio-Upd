import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Calendar } from 'lucide-react';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const educationData = [
    {
      degree: "Bachelor of Technology",
      institution: "Malla Reddy College of Engineering",
      period: "2023 - 2027",
      description: "Computer Science & Engineering",
      status: "current"
    },
    {
      degree: "Intermediate",
      institution: "Sri Chaitanya Junior College",
      period: "2021 - 2023",
      description: "Mathematics, Physics, Chemistry",
      status: "completed"
    },
    {
      degree: "Secondary School",
      institution: "IICT ZM High School",
      period: "2011 - 2021",
      description: "Academic Excellence",
      status: "completed"
    }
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
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="education" className="portfolio-section">
      <div className="portfolio-container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2 variants={itemVariants} className="section-title">
            Education
          </motion.h2>

          <div className="relative max-w-4xl mx-auto">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent"></div>

            <div className="space-y-12">
              {educationData.map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-primary glow-primary z-10"></div>
                  
                  {/* Content Card */}
                  <div className={`ml-16 md:ml-0 w-full md:w-5/12 ${
                    index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                  }`}>
                    <motion.div
                      whileHover={{ y: -5, scale: 1.02 }}
                      className="portfolio-card"
                    >
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <GraduationCap className="text-primary" size={24} />
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Calendar size={16} className="text-foreground-muted" />
                            <span className="text-sm text-foreground-muted">{item.period}</span>
                            {item.status === 'current' && (
                              <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full">
                                Current
                              </span>
                            )}
                          </div>
                          
                          <h3 className="text-xl font-bold text-foreground mb-2">
                            {item.degree}
                          </h3>
                          
                          <p className="text-primary font-medium mb-2">
                            {item.institution}
                          </p>
                          
                          <p className="text-foreground-muted">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;