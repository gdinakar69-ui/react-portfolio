import ProjectCard from "./ProjectCard";

function Projects() {

    const projects = [
        {
            id: 1,
            title: "Weather Dashboard",
            technology: "React"
        },
        {
            id: 2,
            title: "To-Do List",
            technology: "JavaScript"
        },
        {
            id: 3,
            title: "Personal Portfolio",
            technology: "React"
        },
        {
            id: 4,
            title: "ShopEase",
            technology: "HTML, CSS, JavaScript"
        }
    ];

    return (
        <section id="projects">
            <h1>My Projects</h1>

            <div className="projects-grid">
                {projects.map((project) => (
                    <ProjectCard
                        key={project.id}
                        title={project.title}
                        technology={project.technology}
                    />
                ))}
            </div>

        </section>
    );
}

export default Projects;