"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, Mail, Linkedin, Github, User, Download, Menu, X, ChevronDown, Star, Calendar } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setActiveSection(sectionId)
      setIsMenuOpen(false)
    }
  }

  const skills = [
    "React",
    "React Native",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "FastAPI",
    "Microsoft SQL Server",
    "SQLite",
    "Express.js",
    "Docker",
    "Python",
    "Solid.js",
    "lit-html",
    "Tailwind CSS",
    "Postman",
    "Swagger",
    "Redux",
    "HTML/CSS",
    "Git",
    "gitLab",
    "RESTful APIs",
  ]

  const softSkills = [
    "Knowledge Sharing",
    "Problem Solving",
    "Adaptability",
    "Time Management",
    "Continuous Learning",
    "Emotional Intelligence",
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-slate-800">
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrollY > 50 ? "bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-lg" : "bg-transparent"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent"
            >
              MD
            </motion.div>

            <div className="hidden md:flex space-x-8">
              {["home", "about", "experience", "contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize transition-colors duration-200 hover:text-emerald-600 ${activeSection === item ? "text-emerald-600 font-medium" : "text-gray-700 dark:text-gray-300"
                    }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white dark:bg-gray-900 border-t"
            >
              <div className="px-4 py-2 space-y-2">
                {["home", "about", "experience", "projects", "contact"].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="block w-full text-left px-4 py-2 capitalize hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-teal-500/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Makadunyiswe
              </span>
              <br />
              <span className="text-gray-800 dark:text-gray-200">Dingalibala</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto">
              Software Engineer crafting robust, user-centered digital products with passion and precision
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button
                size="lg"
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3"
                onClick={() => scrollToSection("projects")}
              >
                View My Work
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 px-8 py-3 bg-transparent"
                onClick={() => scrollToSection("contact")}
              >
                Get In Touch
              </Button>
            </div>

            <div className="flex justify-center space-x-6">
              <a
                href="mailto:makadunyiswed@gmail.com"
                className="text-gray-600 hover:text-emerald-600 transition-colors"
              >
                <Mail size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/makadunyiswe-dingalibala-686a56299/"
                target="_blank"
                className="text-gray-600 hover:text-emerald-600 transition-colors"
                rel="noreferrer"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://github.com/Dingalibala99"
                target="_blank"
                className="text-gray-600 hover:text-emerald-600 transition-colors"
                rel="noreferrer"
              >
                <Github size={24} />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
        >
          <ChevronDown className="text-gray-400" size={32} />
        </motion.div>
      </section>

      <section id="about" className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-center mb-16 text-gray-800 dark:text-gray-200">About Me</h2>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Card className="p-8 shadow-lg border-0 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20">
                  <CardContent className="p-0">
                    <div className="flex items-center mb-6">
                      <User className="text-emerald-600 mr-3" size={28} />
                      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">Professional Summary</h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                      Motivated and detail-oriented software developer with hands-on experience in maintaining and enhancing internal systems. Skilled in both front-end and back-end development, with a strong foundation in TypeScript, JavaScript, SQL, and frameworks like Lit-HTML and Express.js. Proven ability to contribute to feature development, bug fixing, and system optimization within cross-functional teams. Passionate about creating user-friendly, scalable solutions and improving the overall user experience through thoughtful design and gamification strategies. Adept at working in collaborative environments and committed to writing clean, maintainable code.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Technical Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Soft Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {softSkills.map((skill, index) => (
                      <Badge key={index} variant="outline" className="border-teal-300 text-teal-700 hover:bg-teal-50">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-center mb-16 text-gray-800 dark:text-gray-200">
              Professional Experience
            </h2>

            <div className="space-y-8">
              <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-2xl">Intern</CardTitle>
                      <CardDescription className="text-emerald-100">BBD Software</CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-emerald-100 mb-1">
                        <Calendar size={16} className="mr-2" />
                        February 2025 - July 2025
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-600 dark:text-gray-400 mb-4 font-medium">6 Months Of Work Experience</p>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li className="flex items-start">
                      <Star className="text-emerald-500 mr-2 mt-1 flex-shrink-0" size={16} />
                      Completed intensive training building a productivity tool inspired by Trello and Monday.com
                    </li>
                    <li className="flex items-start">
                      <Star className="text-emerald-500 mr-2 mt-1 flex-shrink-0" size={16} />
                      Developed full-stack applications using Solid.js, Python, and SQLite
                    </li>
                    <li className="flex items-start">
                      <Star className="text-emerald-500 mr-2 mt-1 flex-shrink-0" size={16} />
                      Worked with Microsoft SQL Server, Flyway, Docker, and RESTful APIs
                    </li>
                    <li className="flex items-start">
                      <Star className="text-emerald-500 mr-2 mt-1 flex-shrink-0" size={16} />
                      Collaborated with development teams on Angular and Lit frameworks
                    </li>
                  </ul>
                  <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <strong>Reference:</strong> Naomi@bbdsoftware.com | 073 158 2450
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-2xl">Junior Tech Lead</CardTitle>
                      <CardDescription className="text-teal-100">Umuzi</CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-teal-100 mb-1">
                        <Calendar size={16} className="mr-2" />
                        January 2024
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-600 dark:text-gray-400 mb-4 font-medium">Second Year Experience</p>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li className="flex items-start">
                      <Star className="text-teal-500 mr-2 mt-1 flex-shrink-0" size={16} />
                      Facilitated stand-ups and managed daily team productivity
                    </li>
                    <li className="flex items-start">
                      <Star className="text-teal-500 mr-2 mt-1 flex-shrink-0" size={16} />
                      Developed applications using React, Redux, Sagas, and React Native
                    </li>
                    <li className="flex items-start">
                      <Star className="text-teal-500 mr-2 mt-1 flex-shrink-0" size={16} />
                      Led team collaboration through pod-sessions and help-sessions
                    </li>
                  </ul>
                  <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <strong>Reference:</strong> muzi.mkhonto@umuzi.org | 084 411 8584
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-2xl">Learnership</CardTitle>
                      <CardDescription className="text-cyan-100">Umuzi</CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-cyan-100 mb-1">
                        <Calendar size={16} className="mr-2" />
                        January 2023
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-600 dark:text-gray-400 mb-4 font-medium">First Year Experience</p>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li className="flex items-start">
                      <Star className="text-cyan-500 mr-2 mt-1 flex-shrink-0" size={16} />
                      Developed web applications using JavaScript, HTML, CSS, and Node.js
                    </li>
                    <li className="flex items-start">
                      <Star className="text-cyan-500 mr-2 mt-1 flex-shrink-0" size={16} />
                      Enhanced backend functionality with PostgreSQL, Express.js, and Docker
                    </li>
                  </ul>
                  <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <strong>Reference:</strong> lisa.mabe@umuzi.org | 067 696 2462
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-8">Let's Work Together</h2>
            <p className="text-xl mb-12 max-w-2xl mx-auto opacity-90">
              Ready to bring your ideas to life? I'm always excited to work on new projects and collaborate with amazing
              teams.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <a
                href="tel:+27719683272"
                className="flex items-center justify-center space-x-3 p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
              >
                <Phone size={20} />
                <span>+27 71 968 3272</span>
              </a>
              <a
                href="mailto:makadunyiswed@gmail.com"
                className="flex items-center justify-center space-x-3 p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
              >
                <Mail size={20} />
                <span>Email Me</span>
              </a>
              <a
                href="https://www.linkedin.com/in/makadunyiswe-dingalibala-686a56299/"
                target="_blank"
                className="flex items-center justify-center space-x-3 p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                rel="noreferrer"
              >
                <Linkedin size={20} />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/Dingalibala99"
                target="_blank"
                className="flex items-center justify-center space-x-3 p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                rel="noreferrer"
              >
                <Github size={20} />
                <span>GitHub</span>
              </a>
            </div>

            <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-3" asChild>
              <a
                href="https://drive.google.com/file/d/1CIy8vV2Vo_UeKrpln5c27Vbf-FwTryH2/view?usp=drive_link"
                target="_blank"
                rel="noreferrer"
              >
                <Download className="mr-2" size={20} />
                Download Full CV
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">© 2025 Makadunyiswe Dingalibala. Crafted with passion and precision.</p>
        </div>
      </footer>
    </div>
  )
}
