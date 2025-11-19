"use client";

import {
  FiGithub,
  FiExternalLink,
  FiCpu,
  FiMessageSquare,
  FiWifi,
} from "react-icons/fi";
import { useState } from "react";

export default function ProjectsSection({ darkMode }) {
  const [activeTab, setActiveTab] = useState("all");
  const [expandedProject, setExpandedProject] = useState(null);

  const projects = [
    {
      id: "MedGuide — GenAI Health Report Interpreter",
      title: "MedGuide — GenAI Health Report Interpreter",
      description:
        "MedGuide is a GenAI-powered health report interpreter that analyzes medical reports and converts complex medical terms into simple, easy-to-understand language. It helps users quickly understand test results, possible concerns, and recommended next steps.",
      technologies: ["Agno", "Langchain", "OpenAI Models", "Cohere", "LanceDB","Python"],
      image: "/image.png",
      githubLink: "https://github.com/Sahil0015/MedGuide",
      // demoLink:
      //   "https://safev-frontend-nextjs-jefddhzjj-adityathodsares-projects.vercel.app/",
      category: "AI",
    },
    {
      id: "TumorNet — Deep Learning Brain Tumor Classifier",
      title: "TumorNet — Deep Learning Brain Tumor Classifier",
      description:
        "TumorNet is an AI-powered brain tumor classifier that leverages convolutional neural networks to analyze MRI scans and determine tumor categories. It supports radiologists by improving diagnostic speed and accuracy.",
      technologies: [
        "CNN",
        "TensorFlow",
        "Keras",
        "Scikit-learn",
        "Python",
       
      ],
      image: "/tunor.png",
           githubLink: "https://github.com/Sahil0015/MedGuide",
      // demoLink:
      //   "https://www.linkedin.com/posts/aditya-thodsare-475366289_springboot-microservices-rabbitmq-activity-7349101989458235393-2Av1",
      // architectureLink:
      //   "https://app.eraser.io/workspace/bIMvUVxGVW2MvIYOgsOc?origin=share&elements=uKAcreQNH_YZDVULBAVyEA",
      category: "AI",
    },
    {
      id: "Conversational RAG Document Retrieval System",
      title: "Conversational RAG Document Retrieval System",
      description:
        "A smart Retrieval-Augmented Generation (RAG) system that allows users to interact with documents through natural conversational queries. It retrieves the most relevant document chunks using vector embeddings and generates accurate, context-aware answers. Designed for fast, scalable, and highly reliable enterprise search workflows.",
      technologies: ["Python", "LangChain", "ChromaDB", "Groq API", "Streamlit"],
      image: "/Rag.png",
      githubLink: "https://github.com/Sahil0015/Conversational_History_RAG_with_PDF",
      // demoLink:
      //   "https://www.linkedin.com/posts/aditya-thodsare-475366289_webapp-printify-springboot-activity-7284180807630368768-WPDF",
      category: "AI",
    },
    {
      id: "Tweets Sentiment Analysis",
      title: "Tweets Sentiment Analysis",
      description:
        "A machine-learning based system that classifies tweets into positive, negative, or neutral sentiments using NLP techniques. It preprocesses noisy Twitter text, extracts linguistic features, and applies trained models for accurate sentiment prediction. Useful for brand monitoring, public opinion tracking, and social media analytics.",
      technologies: [
        "Python",
        "NLTK",
        "Scikit-Learn",
        "WorldCLoud",
        "Matplotlib",
        "Seaborn",
      ],
      image:
        "sentiment.png",
      githubLink:
        "https://github.com/Sahil0015/Twitter_Sentiment_Analysis",
      // demoLink:
      //   "https://www.linkedin.com/posts/aditya-thodsare-475366289_springboot-springsecurity-jwt-activity-7308605498835054596-ANP8?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEX_hRkBUWGwS0w62UxlXfQbiWqh9AcGe6I",
      category: "AI",
    },
    // {
    //   id: "develevate",
    //   title: "DevElevate",
    //   description:
    //     "A modern course platform built with Next.js and TypeScript featuring responsive design, interactive learning tools, and a content management system. Includes features like course progress tracking, interactive coding exercises, and a community discussion forum.",
    //   technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "CMS"],
    //   image: "/develevate.png",
    //   githubLink: "https://github.com/adityathodsare/devElevate-nexjs-frontend",
    //   demoLink: "https://dev-elevate-nexjs-frontend.vercel.app/",
    //   category: "frontend",
    // },
  ];

  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((project) => project.category === activeTab);

  const toggleExpand = (projectId) => {
    setExpandedProject(expandedProject === projectId ? null : projectId);
  };

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 px-4 sm:px-6 md:px-8 lg:px-10 max-w-7xl mx-auto"
    >
      <div className="text-center mb-12 md:mb-16">
        <h2
          className={`text-3xl sm:text-4xl font-bold mb-3 sm:mb-4 bg-gradient-to-r ${
            darkMode
              ? "from-emerald-400 to-teal-300"
              : "from-emerald-600 to-teal-500"
          } bg-clip-text text-transparent inline-block`}
        >
          Featured Projects
        </h2>
        <div className="w-20 sm:w-24 h-1 mx-auto bg-gradient-to-r from-emerald-400 to-teal-400 mb-6 sm:mb-8 rounded-full"></div>
        <p className="text-lg sm:text-xl max-w-3xl mx-auto dark:text-gray-300 text-gray-700 leading-relaxed px-2">
          Explore my portfolio of innovative solutions 
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-8 sm:mb-10">
        <button
          onClick={() => setActiveTab("all")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === "all"
              ? darkMode
                ? "bg-emerald-600 text-white"
                : "bg-emerald-100 text-emerald-800"
              : darkMode
              ? "bg-gray-700 hover:bg-gray-600 text-gray-300"
              : "bg-gray-100 hover:bg-gray-200 text-gray-700"
          }`}
        >
          All Projects
        </button>
        {/* <button
          onClick={() => setActiveTab("iot")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === "iot"
              ? darkMode
                ? "bg-blue-600 text-white"
                : "bg-blue-100 text-blue-800"
              : darkMode
              ? "bg-gray-700 hover:bg-gray-600 text-gray-300"
              : "bg-gray-100 hover:bg-gray-200 text-gray-700"
          }`}
        >
          <FiWifi className="inline mr-1" /> IoT
        </button>
        <button
          onClick={() => setActiveTab("fullstack")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === "fullstack"
              ? darkMode
                ? "bg-purple-600 text-white"
                : "bg-purple-100 text-purple-800"
              : darkMode
              ? "bg-gray-700 hover:bg-gray-600 text-gray-300"
              : "bg-gray-100 hover:bg-gray-200 text-gray-700"
          }`}
        >
          Full Stack
        </button>
        <button
          onClick={() => setActiveTab("backend")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === "backend"
              ? darkMode
                ? "bg-amber-600 text-white"
                : "bg-amber-100 text-amber-800"
              : darkMode
              ? "bg-gray-700 hover:bg-gray-600 text-gray-300"
              : "bg-gray-100 hover:bg-gray-200 text-gray-700"
          }`}
        >
          Backend
        </button>
        <button
          onClick={() => setActiveTab("frontend")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === "frontend"
              ? darkMode
                ? "bg-cyan-600 text-white"
                : "bg-cyan-100 text-cyan-800"
              : darkMode
              ? "bg-gray-700 hover:bg-gray-600 text-gray-300"
              : "bg-gray-100 hover:bg-gray-200 text-gray-700"
          }`}
        >
          Frontend
        </button> */}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-6 sm:gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className={`group relative overflow-hidden rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl transition-all ${
              darkMode ? "bg-gray-800" : "bg-white"
            }`}
          >
            <div className="flex flex-col md:flex-row">
              {/* Project Image */}
              <div className="md:w-1/3 relative overflow-hidden h-48 sm:h-56 md:h-auto">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  width={800}
                  height={450}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent md:bg-gradient-to-r md:from-gray-900/60 md:to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Project Content */}
              <div className="md:w-2/3 p-4 sm:p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`px-2 sm:px-3 py-1 text-xs rounded-full font-medium ${
                        darkMode
                          ? "bg-gray-700 text-emerald-400"
                          : "bg-gray-100 text-emerald-600"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <p
                  className={`dark:text-gray-300 text-gray-700 mb-4 text-sm sm:text-base ${
                    expandedProject === project.id ? "" : "line-clamp-3"
                  }`}
                >
                  {project.description}
                </p>

                <button
                  onClick={() => toggleExpand(project.id)}
                  className={`text-xs sm:text-sm font-medium mb-4 ${
                    darkMode
                      ? "text-emerald-400 hover:text-emerald-300"
                      : "text-emerald-600 hover:text-emerald-500"
                  }`}
                >
                  {expandedProject === project.id ? "Show less" : "Read more"}
                </button>

                <div className="flex flex-wrap gap-3 sm:gap-4">
                  {project.githubLinks ? (
                    project.githubLinks.map((link, i) => (
                      <a
                        key={i}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center text-xs sm:text-sm font-medium px-3 py-2 rounded-lg ${
                          darkMode
                            ? "bg-gray-700 hover:bg-gray-600 text-emerald-400"
                            : "bg-gray-100 hover:bg-gray-200 text-emerald-600"
                        }`}
                      >
                        <FiGithub className="mr-2" /> {link.label}
                      </a>
                    ))
                  ) : (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center text-xs sm:text-sm font-medium px-3 py-2 rounded-lg ${
                        darkMode
                          ? "bg-gray-700 hover:bg-gray-600 text-emerald-400"
                          : "bg-gray-100 hover:bg-gray-200 text-emerald-600"
                      }`}
                    >
                      <FiGithub className="mr-2" /> Code
                    </a>
                  )}

                  {project.demoLink && (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center text-xs sm:text-sm font-medium px-3 py-2 rounded-lg ${
                        darkMode
                          ? "bg-gray-700 hover:bg-gray-600 text-blue-400"
                          : "bg-gray-100 hover:bg-gray-200 text-blue-600"
                      }`}
                    >
                      <FiExternalLink className="mr-2" /> Demo
                    </a>
                  )}

                  {project.architectureLink && (
                    <a
                      href={project.architectureLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center text-xs sm:text-sm font-medium px-3 py-2 rounded-lg ${
                        darkMode
                          ? "bg-gray-700 hover:bg-gray-600 text-purple-400"
                          : "bg-gray-100 hover:bg-gray-200 text-purple-600"
                      }`}
                    >
                      <FiCpu className="mr-2" /> Architecture
                    </a>
                  )}

                  {project.id === "printify" && (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center text-xs sm:text-sm font-medium px-3 py-2 rounded-lg ${
                        darkMode
                          ? "bg-gray-700 hover:bg-gray-600 text-cyan-400"
                          : "bg-gray-100 hover:bg-gray-200 text-cyan-600"
                      }`}
                    >
                      <FiMessageSquare className="mr-2" /> Chat Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
