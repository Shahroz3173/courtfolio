import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram, Mail, ExternalLink } from 'lucide-react';

const Section = ({ children, className }) => {
  return (
    <motion.section
      className={`h-screen w-screen flex flex-col justify-center px-10 md:px-24 mx-auto max-w-7xl ${className}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      {children}
    </motion.section>
  );
};

export const Interface = () => {
  return (
    <div className="flex flex-col w-full text-sketch-ink relative pointer-events-none">
      {/* Page 1: Hero */}
      <Section className="items-start">
        <motion.div className="flex flex-col gap-4 pointer-events-auto">
          <motion.h1 
            className="text-6xl md:text-8xl font-hand font-extrabold tracking-tighter"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            SAKSHI BENI
          </motion.h1>
          <p className="text-2xl md:text-3xl text-sketch-accent font-semibold">
            Creative Developer & Digital Problem Solver
          </p>
          <div className="bg-sketch-ink text-sketch-bg px-4 py-2 w-max rounded-md font-bold mb-4 font-hand transform -rotate-2 sketch-border">
            "Where Creativity Meets Code"
          </div>
          <div className="flex gap-4 mt-6">
            <button className="px-6 py-3 bg-transparent text-sketch-ink font-bold text-lg sketch-border hover:bg-sketch-ink hover:text-sketch-bg transition-colors duration-300">
              Explore My World
            </button>
            <button className="px-6 py-3 bg-transparent text-sketch-ink font-bold text-lg underline decoration-2 underline-offset-4 hover:decoration-dashed transition-all duration-300">
              View Projects
            </button>
          </div>
        </motion.div>
      </Section>

      {/* Page 2: About Me Island */}
      <Section className="items-end text-right">
        <div className="max-w-2xl bg-sketch-paper p-8 rounded-xl sketch-border pointer-events-auto transform rotate-1 shadow-lg">
          <h2 className="text-4xl font-hand font-bold mb-6">About Sakshi</h2>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-48 h-48 rounded-full border-4 border-sketch-ink sketch-border flex items-center justify-center bg-gray-200 flex-shrink-0 relative">
              <span className="text-gray-500 font-hand absolute text-center px-4 font-bold transform -rotate-12">Photo Coming Soon</span>
              <img src="https://ui-avatars.com/api/?name=Sakshi+Beni&background=random&size=256&rounded=true" alt="Sakshi Placeholder" className="w-full h-full rounded-full object-cover mix-blend-multiply opacity-50" />
            </div>
            <div className="text-lg text-left font-medium text-sketch-accent flex flex-col gap-4">
              <p>
                Passionate developer with a love for building innovative web applications and digital experiences.
              </p>
              <ul className="list-disc pl-5 font-hand flex flex-col gap-2">
                <li>Problem Solving</li>
                <li>Clean Code</li>
                <li>User Experience</li>
                <li>Modern Technologies</li>
                <li>Continuous Learning</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Page 3: Skills City */}
      <Section className="items-start">
        <div className="max-w-3xl pointer-events-auto">
          <h2 className="text-5xl font-hand font-bold mb-10 inline-block border-b-4 border-sketch-ink pb-2">Skills City</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 sketch-border transform -rotate-1 hover:rotate-0 transition-transform">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2"><span className="text-3xl">🎨</span> Frontend District</h3>
              <div className="flex flex-wrap gap-2">
                {['HTML', 'CSS', 'Tailwind CSS', 'JavaScript', 'React', 'Next.js'].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-gray-100 rounded-md font-medium text-sm">{skill}</span>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 sketch-border transform rotate-1 hover:rotate-0 transition-transform">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2"><span className="text-3xl">⚙️</span> Backend District</h3>
              <div className="flex flex-wrap gap-2">
                {['FastAPI', 'Python'].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-gray-100 rounded-md font-medium text-sm">{skill}</span>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 sketch-border transform rotate-2 hover:rotate-0 transition-transform">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2"><span className="text-3xl">🗄️</span> Database Zone</h3>
              <div className="flex flex-wrap gap-2">
                {['MySQL', 'MongoDB'].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-gray-100 rounded-md font-medium text-sm">{skill}</span>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 sketch-border transform -rotate-2 hover:rotate-0 transition-transform">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2"><span className="text-3xl">🛠️</span> Tools Area</h3>
              <div className="flex flex-wrap gap-2">
                {['VS Code', 'Antigravity', 'Claude', 'Gemini', 'Git', 'GitHub'].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-gray-100 rounded-md font-medium text-sm">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Page 4: Education */}
      <Section className="items-center text-center">
        <div className="max-w-4xl pointer-events-auto mt-10">
          <h2 className="text-5xl font-hand font-bold mb-12 border-b-4 border-sketch-ink inline-block pb-2 transform rotate-1 bg-white px-4">Academic Journey</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <motion.div 
              className="bg-white p-8 rounded-xl sketch-border transform -rotate-1 hover:rotate-0 transition-transform shadow-lg relative"
              whileHover={{ y: -5 }}
            >
              <div className="absolute -top-6 -left-4 text-4xl bg-white p-3 rounded-full sketch-border transform -rotate-12">🏫</div>
              <h3 className="text-2xl font-bold font-hand mb-2 text-left">Polytechnic</h3>
              <h4 className="text-xl text-sketch-accent font-semibold mb-4 text-left">Electronics Engineering</h4>
              <p className="text-gray-600 font-medium text-left">Built a strong foundation in electronics, circuits, and core engineering principles.</p>
            </motion.div>

            <motion.div 
              className="bg-white p-8 rounded-xl sketch-border transform rotate-1 hover:rotate-0 transition-transform shadow-lg relative"
              whileHover={{ y: -5 }}
            >
              <div className="absolute -top-6 -right-4 text-4xl bg-white p-3 rounded-full sketch-border transform rotate-12">🎓</div>
              <h3 className="text-2xl font-bold font-hand mb-2 text-left">B.Tech CSE</h3>
              <h4 className="text-xl text-sketch-accent font-semibold mb-4 text-left">Women Institute of Technology</h4>
              <p className="text-gray-600 font-medium text-left">Specialized in Computer Science, focusing on modern software engineering.</p>
            </motion.div>
          </div>

          <motion.div className="mt-12 bg-sketch-paper p-6 rounded-xl sketch-border mx-auto max-w-4xl transform -rotate-1 shadow-md">
            <h3 className="text-2xl font-bold font-hand mb-4 flex items-center justify-center gap-2"><span>🎯</span> Core Focus Areas</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {['Frontend', 'Backend', 'Python & FastAPI', 'Database Design', 'AI'].map((focus, i) => (
                <span key={i} className="px-4 py-2 border-2 border-sketch-ink text-sketch-ink font-bold rounded-lg bg-white text-base transform transition-transform hover:-translate-y-1 hover:shadow-md">{focus}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Pages 5 & 6: Projects Gallery (Needs multiple screens for scrolling) */}
      <Section className="items-center justify-start pt-20">
        <h2 className="text-5xl font-hand font-bold mb-10 pointer-events-auto transform -rotate-2 bg-sketch-ink text-white px-6 py-3 rounded-lg">Projects Gallery</h2>
      </Section>
      
      <Section className="items-center justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl pointer-events-auto">
          {[
            { title: 'Smart Event Management', tech: 'React, Spring Boot, MySQL' },
            { title: 'AI WhatsApp Automation', tech: 'Node.js, OpenAI, APIs' },
            { title: 'Transit Platform', tech: 'React, Tailwind, PostgreSQL' },
            { title: 'Expense Manager', tech: 'React, Context API, Supabase' },
            { title: 'Portfolio Website', tech: 'Three.js, React, Tailwind' },
            { title: 'SaaS Application', tech: 'Next.js, Tailwind, Prisma' }
          ].map((project, idx) => (
            <motion.div 
              key={idx}
              className="bg-white rounded-xl overflow-hidden sketch-border group hover:shadow-xl transition-all duration-300"
              whileHover={{ y: -10 }}
            >
              <div className="h-48 bg-gray-200 border-b-2 border-sketch-ink relative overflow-hidden flex items-center justify-center">
                <span className="font-hand text-gray-400 font-bold transform -rotate-12 text-xl absolute z-10 w-full text-center">Placeholder Image</span>
                <div className="absolute inset-0 bg-gradient-to-tr from-gray-300 to-gray-50 opacity-50 group-hover:scale-110 transition-transform duration-700"></div>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold font-hand mb-2">{project.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{project.tech}</p>
                <div className="flex gap-3">
                  <button className="flex items-center gap-1 text-sm font-bold border-2 border-sketch-ink px-3 py-1 rounded hover:bg-sketch-ink hover:text-white transition-colors">
                    <Github size={16} /> GitHub
                  </button>
                  <button className="flex items-center gap-1 text-sm font-bold border-2 border-sketch-ink px-3 py-1 rounded hover:bg-sketch-ink hover:text-white transition-colors">
                    <ExternalLink size={16} /> Live
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Page 6: Journey Timeline */}
      <Section className="items-start">
        <div className="max-w-xl pointer-events-auto relative">
          <h2 className="text-5xl font-hand font-bold mb-12 relative z-10 bg-white px-4 py-2 inline-block sketch-border">Journey & Growth</h2>
          
          <div className="absolute left-8 top-24 bottom-0 w-1 bg-sketch-ink border-l-2 border-dashed border-white"></div>
          
          <div className="flex flex-col gap-10">
            {[
              'Learning Programming',
              'First Project',
              'Full Stack Development',
              'Internship Experience',
              'Open Source Contributions',
              'Future Goals'
            ].map((station, i) => (
              <motion.div 
                key={i} 
                className="relative pl-16"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="absolute left-5 top-1 w-6 h-6 rounded-full bg-white border-4 border-sketch-ink sketch-border transform hover:scale-150 transition-transform z-10"></div>
                <div className="bg-sketch-paper p-4 rounded-lg sketch-border transform hover:rotate-1 transition-transform">
                  <h3 className="font-bold text-lg font-hand">{station}</h3>
                  <p className="text-sm text-gray-600 mt-1">Journey milestone reached successfully.</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Page 7: Achievements */}
      <Section className="items-center text-center">
        <div className="pointer-events-auto">
          <h2 className="text-5xl font-hand font-bold mb-12 transform rotate-2">Trophy Platform</h2>
          <div className="flex flex-wrap justify-center gap-6 max-w-4xl">
            {[
              { icon: '🎓', title: 'Academic Projects' },
              { icon: '🏆', title: 'Hackathons' },
              { icon: '📜', title: 'Certifications' },
              { icon: '🌟', title: 'Open Source' }
            ].map((ach, i) => (
              <motion.div 
                key={i}
                className="bg-white p-6 w-48 h-48 flex flex-col items-center justify-center gap-4 rounded-xl sketch-border hover:shadow-xl cursor-pointer"
                whileHover={{ y: -10, rotate: i % 2 === 0 ? 5 : -5 }}
              >
                <div className="text-5xl">{ach.icon}</div>
                <h4 className="font-bold font-hand">{ach.title}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Page 8: Contact Section */}
      <Section className="items-center">
        <div className="bg-white p-10 rounded-2xl sketch-border max-w-4xl w-full flex flex-col md:flex-row gap-12 pointer-events-auto shadow-2xl relative overflow-hidden">
          {/* Sketchy tape design on top */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-8 bg-black/10 rotate-2"></div>
          
          <div className="w-full md:w-1/2">
            <h2 className="text-5xl font-hand font-bold mb-4">Let's Talk!</h2>
            <p className="text-gray-600 mb-8 font-medium">Have an idea? Let's build something magical together.</p>
            
            <div className="flex flex-col gap-6 font-hand font-bold text-lg">
              <a href="#" className="flex items-center gap-4 hover:text-blue-600 transition-colors">
                <div className="p-3 bg-gray-100 rounded-full sketch-border"><Mail size={24} /></div>
                hello@sakshibeni.com
              </a>
              <a href="#" className="flex items-center gap-4 hover:text-blue-600 transition-colors">
                <div className="p-3 bg-gray-100 rounded-full sketch-border"><Linkedin size={24} /></div>
                LinkedIn /sakshibeni
              </a>
              <a href="#" className="flex items-center gap-4 hover:text-blue-600 transition-colors">
                <div className="p-3 bg-gray-100 rounded-full sketch-border"><Github size={24} /></div>
                GitHub /sakshibeni
              </a>
              <a href="#" className="flex items-center gap-4 hover:text-blue-600 transition-colors">
                <div className="p-3 bg-gray-100 rounded-full sketch-border"><Instagram size={24} /></div>
                Instagram /sakshibeni
              </a>
            </div>
          </div>
          
          <div className="w-full md:w-1/2">
            <form className="flex flex-col gap-4 font-hand">
              <div>
                <label className="font-bold block mb-1">Name</label>
                <input type="text" className="w-full p-3 rounded-md border-2 border-sketch-ink bg-sketch-bg focus:outline-none focus:bg-white transition-colors" placeholder="Your Name" />
              </div>
              <div>
                <label className="font-bold block mb-1">Email</label>
                <input type="email" className="w-full p-3 rounded-md border-2 border-sketch-ink bg-sketch-bg focus:outline-none focus:bg-white transition-colors" placeholder="your@email.com" />
              </div>
              <div>
                <label className="font-bold block mb-1">Message</label>
                <textarea rows="4" className="w-full p-3 rounded-md border-2 border-sketch-ink bg-sketch-bg focus:outline-none focus:bg-white transition-colors resize-none" placeholder="Hey Sakshi, I have a fantastic project..."></textarea>
              </div>
              <button type="button" className="bg-sketch-ink text-white font-bold text-xl py-4 rounded-md sketch-border transform hover:-translate-y-1 hover:shadow-lg transition-all">
                Send Message ✈️
              </button>
            </form>
          </div>
        </div>
      </Section>
    </div>
  );
};
