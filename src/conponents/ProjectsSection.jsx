import { ArrowRight, ExternalLink, Github } from "lucide-react";
import React from "react";

const projects = [
  {
    id: 1,
    title: "Amazon Clone",
    description:
      "An e-commerce web application that mimics the functionality of Amazon, built with React, Redux, and Firebase.",
    link: "#",
    githubLink: "#",
    image: "/public/projects/project1.jpeg",
    tags: ["React", "Redux", "Firebase"],
  },
  {
    id: 2,
    title: "Gym Website",
    description:
      "A responsive website for a gym, featuring class schedules, trainer profiles, and membership sign-up, built with HTML, CSS, and JavaScript.",
    link: "#",
    githubLink: "#",
    image: "/public/projects/project2.jpeg",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 3,
    title: "Netflix Clone",
    description:
      "A web application that replicates the Netflix user interface and streaming functionality, built with React and TMDB API.",
    link: "#",
    githubLink: "#",
    image: "/public/projects/project3.jpeg",
    tags: ["React", "TMDB API", "CSS"],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 px-5 relative ">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my projects. Each project was carefully crafted to
          showcase my skills and dedication to web development.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, key) => (
                <div key={key}
                    className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover">
                    <div className="h-48 overflow-hidden">
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>

                    <div className="p-6">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map((tag) => (
                          <span className="px-2 py-1 text-xs font-medium rounded-full border bg-secondary text-secondary-foreground">{tag}</span>
                        ))}
                      </div>
                    

                    <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                    <div className="flex justify-between items-center">
                      <div className="flex space-x-3">
                        <a href={project.link}>
                          <ExternalLink size={20} className="text-foreground/80 hover:text-primary transition-colors duration-300"/>
                        </a>
                        <a href={project.githubLink} target="_blank">
                          <Github 
                          size={20}
                          className="text-foreground/80 hover:text-primary transition-colors duration-300"/>
                        </a>
                      </div>
                    </div>
                    </div>
                </div>
            ))}
        </div>

        <div className="mt-12 text-center"> 
          <a 
          className="cosmic-button flex items-center mx-auto gap-2 w-fit"
          href="https://github.com/emran449"
          target="_blank"
          >
            Check out more on my GitHub <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
