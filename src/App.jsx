import "./App.css";

const name = "Maaz Ahmad";
const profession = "Frontend Developer";
const experience = 1;
const skills = ["HTML", "CSS", "JavaScript", "React"];

const developersInfo = [
  {
    id: 1,
    name,
    profession,
    experience,
    skills,
    image:
      "https://media.istockphoto.com/id/1388253782/photo/positive-successful-millennial-business-professional-man-head-shot-portrait.webp?a=1&b=1&s=612x612&w=0&k=20&c=CYtNAx70jQEi71qyzo6Cw1boTW3bpLcwQfXZmy5IxW4=",
    bio: "I build clean and responsive web interfaces with React.",
    color: "#1d4ed8",
  },
  {
    id: 2,
    name: "Sara Khan",
    profession: "UI Developer",
    experience: 3,
    skills: ["Figma", "CSS", "Tailwind", "React"],
    image:
      "https://media.istockphoto.com/id/1437816897/photo/business-woman-manager-or-human-resources-portrait-for-career-success-company-we-are-hiring.webp?a=1&b=1&s=612x612&w=0&k=20&c=u5RPl326UFf1oyrM1iLFJtqdQ3K28TdBdSaSPKeCrdc=",
      bio: "I turn designs into accessible, user-friendly pages.",
    color: "#0f766e",
  },
  {
    id: 3,
    name: "Ali Raza",
    profession: "Backend Developer",
    experience: 1,
    skills: ["Node.js", "express.js", "MongoDB", "Git"],
    image:
      "https://media.istockphoto.com/id/1309328823/photo/headshot-portrait-of-smiling-male-employee-in-office.webp?a=1&b=1&s=612x612&w=0&k=20&c=f4jSwZ_zYOQopFOIcL8Xhz2aaqnUAdzs1-yU-s9t8eU=",
      bio: "I enjoy designing APIs and working with databases.",
    color: "#7c3aed",
  },
];

function Header() {
  return (
    <h1 style={{ color: "#1d4ed8", textAlign: "center" }}>
      Developer Profiles
    </h1>
  );
}

function ProfileCard({
  name,
  profession,
  experience,
  skills,
  image,
  bio,
  color,
}) {
  return (
    <div
      className="profile-card"
      style={{ padding: "24px", borderTop: `6px solid ${color}` }}
    >
      <img className="profile-image" src={image} alt={`Portrait of ${name}`} />
      <h2 className="profile-name" style={{ color: color }}>
        Name: {name}
      </h2>
      <p>Profession: {profession}</p>
      <p>
        Experience: {experience} {experience === 1 ? "year" : "years"}
      </p>
      <p>{bio}</p>

      <h3>Skills</h3>
      <ul className="skills-list">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <button
        className="contact-button"
        style={{ backgroundColor: color, color: "white" }}
        onClick={() => alert(`Contacting ${name}`)}
      >
        Contact {name}
      </button>
    </div>
  );
}

const App = () => {
  return (
    <>
      <Header />
      <main className="profile-grid">
        {developersInfo.map(({ id, ...developer }) => (
          <ProfileCard key={id} {...developer} />
        ))}
      </main>
    </>
  );
};

export default App;
