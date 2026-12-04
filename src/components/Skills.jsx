import SkillCard from "./SkillCard";

function Skills() {

    const skills = [
        "Python",
        "Java",
        "C",
        "JavaScript",
        "React",
        "HTML",
        "CSS"
    ];

    return (
        <section id="skills">
            <h1>My Skills</h1>

            {skills.map((skill, index) => (
                <SkillCard
                    key={index}
                    skill={skill}
                />
            ))}

        </section>
    );
}

export default Skills;