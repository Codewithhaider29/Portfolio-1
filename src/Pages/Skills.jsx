import '../Style/Skills.css';

function Skills() {
  const skillsData = [
    {
      title: 'UI/UX',
      skills: [
        { name: 'Figma', level: 'Experienced' },
        { name: 'Sketch', level: 'Intermediate' },
        { name: 'XD', level: 'Intermediate' }
      ]
    },
    {
      title: 'Frontend Development',
      skills: [
        { name: 'HTML', level: 'Experienced' },
        { name: 'CSS', level: 'Experienced' },
        { name: 'JavaScript', level: 'Experienced' },
        { name: 'Tailwind', level: 'Intermediate' },
        { name: 'Bootstrap', level: 'Experienced' },
        { name: 'React', level: 'Experienced' },
        { name: 'TypeScript', level: 'Intermediate' },  
        { name: 'Next.js', level: 'Intermediate' },
      ]
    },
    {
      title: 'Backend Development',
      skills: [
        { name: 'Node JS', level: 'Experienced' },
        { name: 'MongoDB', level: 'Intermediate' },
        { name: 'PHP', level: 'Experienced' },
        { name: 'MySQL', level: 'Experienced' }
      ]
    },
    {
      title: 'SEO',
      skills: [
        { name: 'Keyword Research', level: 'Experienced' },
        { name: 'On-Page SEO', level: 'Experienced' },
        { name: 'Off-Page SEO', level: 'Intermediate' },
        { name: 'Technical SEO', level: 'Intermediate' },
        { name: 'Google Analytics', level: 'Experienced' },
        { name: 'SEO Tools (Ahrefs, SEMrush)', level: 'Experienced' }
      ]
    },
    {
      title: 'Video Editing',
      skills: [
        { name: 'Adobe Premiere Pro', level: 'Experienced' },
        { name: 'Capcut', level: 'Experienced' },
        { name: 'Motion Graphics', level: 'Intermediate' }
      ]
    },
    {
      title: 'Content Creation',
      skills: [
        { name: 'Blog Writing', level: 'Experienced' },
        { name: 'Social Media Management', level: 'Experienced' },
        { name: 'Email Marketing', level: 'Intermediate' },
        { name: 'Copywriting', level: 'Intermediate' }
      ]
    }
  ];

  const CheckIcon = () => (
    <svg 
      stroke="currentColor" 
      fill="currentColor" 
      strokeWidth="0" 
      viewBox="0 0 16 16" 
      className="skill__icon" 
      height="1em" 
      width="1em" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M10.067.87a2.89 2.89 0 0 0-4.134 0l-.622.638-.89-.011a2.89 2.89 0 0 0-2.924 2.924l.01.89-.636.622a2.89 2.89 0 0 0 0 4.134l.637.622-.011.89a2.89 2.89 0 0 0 2.924 2.924l.89-.01.622.636a2.89 2.89 0 0 0 4.134 0l.622-.637.89.011a2.89 2.89 0 0 0 2.924-2.924l-.01-.89.636-.622a2.89 2.89 0 0 0 0-4.134l-.637-.622.011-.89a2.89 2.89 0 0 0-2.924-2.924l-.89.01zm.287 5.984-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7 8.793l2.646-2.647a.5.5 0 0 1 .708.708"></path>
    </svg>
  );

  return (
    <section id="skill">
      <div className="section__wrapper">
        <div className="section__header center">
          <h2 className="primary__title">My Skills</h2>
        </div>

        <div className="skill__container">
          {skillsData.map((skillCategory, index) => (
            <div key={index} className="skill__card">
              <h3>{skillCategory.title}</h3>
              <div className="skill__content">
                {skillCategory.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill__details">
                    <CheckIcon />
                    <div>
                      <h4 className="skill__name">{skill.name}</h4>
                      <small className="text__muted skill__level">{skill.level}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
