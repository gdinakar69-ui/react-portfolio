function ProjectCard(props) {
    return (
        <div className="project-card">
            <h3>{props.title}</h3>
            <p>Technology: {props.technology}</p>
        </div>
    );
}

export default ProjectCard;