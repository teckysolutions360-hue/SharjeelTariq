"use client";

import { useState } from "react";
import Image from "next/image";
import careerhuntImage from "../public/careerhunt.webp";
import meerhooImage from "../public/Meerhoo.webp";
import chatbotImage from "../public/chatbot.webp";
import saasImage from "../public/saas.webp";
import blogImage from "../public/blogsite.webp";

const projects = [
  {
    title: "CareerHunt - Job & Internship Portal",
    desc: "A modern job platform connecting job seekers, students, companies, and recruiters through a fast, accessible application experience.",
    tags: ["Next.js", "React", "Node.js", "SEO"],
<<<<<<< HEAD
    category: "Full-Stack",
    features: ["Modern job portal interface", "Job search and discovery", "Profile management", "Employer dashboard"],
    image: careerhuntImage,
=======
    client: "CareerHunt",
    duration: "4 Weeks",
    category: "Full-Stack",
    features: ["Modern job portal interface", "Job search and discovery", "Profile management", "Employer dashboard"],
    image: careerhuntImage,
    featured: true,
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
  },
  {
    title: "Meerhoo - Shopify Store",
    desc: "A conversion-focused Shopify storefront with a polished shopping experience and responsive product presentation.",
    tags: ["Shopify", "Liquid", "SEO"],
<<<<<<< HEAD
=======
    client: "Meerhoo",
    duration: "3 Weeks",
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
    category: "E-commerce",
    features: ["Custom storefront experience", "Responsive product layout", "Conversion-focused sections", "SEO-ready structure"],
    image: meerhooImage,
  },
  {
    title: "E-commerce Support Chatbot",
    desc: "An AI chatbot designed to answer customer questions and improve support workflows for an online store.",
    tags: ["AI", "Chatbot", "Automation"],
<<<<<<< HEAD
=======
    client: "E-commerce Brand",
    duration: "2 Weeks",
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
    category: "AI Automation",
    features: ["Product question answering", "Customer support automation", "Conversation handoff", "Knowledge base integration"],
    image: chatbotImage,
  },
  {
    title: "SaaS Management Platform",
    desc: "A scalable SaaS interface with dashboards, account workflows, and product controls built for growing teams.",
    tags: ["Next.js", "Node.js", "Dashboard"],
<<<<<<< HEAD
=======
    client: "SaaS Product",
    duration: "6 Weeks",
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
    category: "SaaS",
    features: ["Account dashboards", "Product workflows", "Role-based controls", "Scalable application structure"],
    image: saasImage,
  },
  {
    title: "Germany Jobs Blog",
    desc: "A focused content platform covering Germany jobs, industries, and practical career opportunities for international applicants.",
    tags: ["Content", "SEO", "WordPress"],
<<<<<<< HEAD
=======
    client: "Germany Jobs Guide",
    duration: "3 Weeks",
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
    category: "Content & SEO",
    features: ["Germany jobs content hub", "Search-friendly information architecture", "Industry-focused articles", "Responsive reading experience"],
    image: blogImage,
  },
];

<<<<<<< HEAD
const projectCategories = ["All", ...new Set(projects.map((project) => project.category))];

function ProjectCard({ project, onOpen, featured = false }) {
  return (
    <article className={`project-showcase-card ${featured ? "project-showcase-featured" : ""}`}>
=======
function ProjectCard({ project, onOpen }) {
  return (
    <article className={`project-showcase-card ${project.featured ? "project-showcase-featured" : ""}`}>
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
      <div className="project-image-wrap">
        <Image
          className="project-image"
          src={project.image}
          alt={`${project.title} preview`}
          quality={95}
<<<<<<< HEAD
          sizes={featured ? "(max-width: 760px) 92vw, 680px" : "(max-width: 760px) 92vw, 380px"}
        />
        <button className="project-image-label" type="button" onClick={() => onOpen(project)}>
          Project details <span aria-hidden="true">-&gt;</span>
=======
          sizes={project.featured ? "(max-width: 760px) 92vw, 680px" : "(max-width: 760px) 92vw, 380px"}
        />
        <button className="project-image-label" type="button" onClick={() => onOpen(project)}>
          View Project <span aria-hidden="true">-&gt;</span>
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
        </button>
      </div>
      <div className="project-showcase-content">
        <h3>{project.title}</h3>
        <p>{project.desc}</p>
        <div className="project-tags">
          {project.tags.map((tag) => <span className="pill" key={tag}>{tag}</span>)}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
<<<<<<< HEAD
  const [activeCategory, setActiveCategory] = useState("All");
  const visibleProjects = activeCategory === "All"
    ? projects
    : projects.filter((project) => project.category === activeCategory);
=======
  const featuredProject = projects[0];
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a

  return (
    <section className="section projects-section" id="work">
      <div className="wrap">
        <div className="section-head projects-head">
          <span className="eyebrow">Selected work</span>
          <h2>A few things I&apos;ve built.</h2>
          <p>Real products and digital experiences across jobs, commerce, AI, SaaS, and content.</p>
        </div>
<<<<<<< HEAD
        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {projectCategories.map((category) => (
            <button
              type="button"
              key={category}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <p className="project-result-count" role="status" aria-live="polite">
          Showing {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}
          {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
        </p>
        {visibleProjects[0] && (
          <ProjectCard project={visibleProjects[0]} onOpen={setSelectedProject} featured />
        )}
        {visibleProjects.length > 1 && (
          <div className="project-showcase-grid">
            {visibleProjects.slice(1).map((project) => (
              <ProjectCard project={project} onOpen={setSelectedProject} key={project.title} />
            ))}
          </div>
        )}
=======
        <ProjectCard project={featuredProject} onOpen={setSelectedProject} />
        <div className="project-showcase-grid">
          {projects.slice(1).map((project) => <ProjectCard project={project} onOpen={setSelectedProject} key={project.title} />)}
        </div>
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
      </div>
      {selectedProject && (
        <div className="project-modal-backdrop" role="presentation" onClick={() => setSelectedProject(null)}>
          <article className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" onClick={(event) => event.stopPropagation()}>
<<<<<<< HEAD
            <button className="project-modal-close" type="button" aria-label="Close project details" onClick={() => setSelectedProject(null)}>×</button>
=======
            <button className="project-modal-close" type="button" aria-label="Close project details" onClick={() => setSelectedProject(null)}>x</button>
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
            <div className="project-modal-image-wrap">
              <Image src={selectedProject.image} alt={`${selectedProject.title} preview`} fill sizes="(max-width: 760px) 92vw, 720px" quality={95} />
            </div>
            <div className="project-modal-content">
              <span className="project-modal-category">{selectedProject.category}</span>
              <h2 id="project-modal-title">{selectedProject.title}</h2>
              <p>{selectedProject.desc}</p>
              <div className="project-modal-meta">
<<<<<<< HEAD
                <div><small>Category</small><strong>{selectedProject.category}</strong></div>
                <div><small>Technologies</small><strong>{selectedProject.tags.join(", ")}</strong></div>
=======
                <div><small>Client</small><strong>{selectedProject.client}</strong></div>
                <div><small>Duration</small><strong>{selectedProject.duration}</strong></div>
                <div><small>Category</small><strong>{selectedProject.category}</strong></div>
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
              </div>
              <h3>Key Features</h3>
              <ul className="project-modal-features">
                {selectedProject.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <div className="project-tags">
                {selectedProject.tags.map((tag) => <span className="pill" key={tag}>{tag}</span>)}
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
