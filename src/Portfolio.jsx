import React, { useState } from "react";
import { FaFacebook,FaExternalLinkAlt ,FaGithub,FaInstagram,FaGoogle, FaLinkedin } from "react-icons/fa";
import avatar from './assets/avatar.png';
import card1 from "./assets/card1.png";
import card2 from "./assets/card2.png";
import card3 from "./assets/card3.png";
import card4 from "./assets/card4.png";
import project1 from "./assets/project1.png"; // replace with your actual images
import project2 from "./assets/project2.png";
import "./App.css";


const Portfolio = () => {
  const workCards = [
  { id: 1, img: card1, title: "Cyber Security Engineer(Servcrust Pvt Limited April 2024 – April 2025.)", desc: "Excellent knowledge in OWASP TOP 10 methodologies.Good Knowledge on all vulnerabilities and attack methods.Vulnerability Assessment includes analysis of bugs in various web applications." },
  { id: 2, img: card2, title: "Cyber Security Engineer(Cantellat Software Private Limited May 2023 – May 2024.)", desc: "Knowledge in using penetration testing tools like Burp Suite ProI involved in Performing static and dynamic analysis of mobile applications to identify potential vulnerabilities, such as SSL Pinning Bypass, Root Detection Bypass and Improper Access Control." },
  { id: 3, img: card3, title: "Cyber security intern( Technospark IT Solutions May 2022 – October 2022.)", desc: "Take your client onboard seamlessly by our amazing tool of digital onboard process." },
  // { id: 4, img: card4, title: "CIB on the Mobile", desc: "Take your client onboard seamlessly by our amazing tool of digital onboard process." },
];

const [data,setData]=useState("");

  return (
    <div className="main">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">Portfolio</div>
        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#work">Work Experience</a></li>
          <li><a href="#skills">Skills</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <main className="hero">
        <div className="intro">
          <div className="avatar-container">
            <img src={avatar} alt="avatar" className="avatar" />
            <p className="intro-text">
              Hello! I am <span className="highlight">Eswar</span>
            </p>
          </div>

          <div className="headline">
            <p className="small-text">A Cyber Security Engineer</p>
            <h3>
              Cybersecurity isn’t just my job—it’s my mission to stay one step ahead of every threat. <br />
              {/* <span className="cover-word">cover</span>... */}
            </h3>
            {/* <p className="sub-text">
              Because if the cover does not impress you what else can?
            </p> */}
          </div>
        </div>

        <div className="role">
          <h2>
            I'm a <span className="highlight">Cyber Security Engineer.</span>
          </h2>
          
        </div>

        <p className="description">
          A self-taught Cybersecurity Analyst with 2 years of industry experience, securing digital systems and ensuring a perfect balance between robust protection and business objectives.
        </p>
      </main>


      <div className="work-section" id="work">
      <h2 className="work-title">Work Experience</h2>
      
      <div className="work-grid">
        {workCards.map((card) => (
          <div key={card.id} className="work-card">
            <img src={card.img} alt={card.title} className="work-img" />
            <div className="work-text">
              <h3>{card.title}</h3>
              <p>{data}</p>
              <button className="learn-btn" onClick={()=>setData(card.desc)}>Learn More</button>
            </div>
          </div>
        ))}
      </div>

      <div className="join-text">
I’m currently looking to join a <span className="highlight">cross-functional</span> team <br /> that values safeguarding people’s lives through secure and resilient systems</div>

    </div>
    <div className="skills" id="skills">
      <h2 className="skills-title">Skills</h2>
      <div className="skills-list">
        <div className="skills-name">Vulnerability Assessment</div>
        <div className="skills-name">Web Application Testing</div>
        <div className="skills-name">Cloud Security Testing</div>
        <div className="skills-name">Android Application Testing</div>
        <div className="skills-name">Network Security Testing</div>
        <div className="skills-name">Interaction Design</div>
        <div className="skills-name">API Pen Testing</div>
        
        
      </div>
</div>
      <section className="projects-section">
      {/* First Project */}
      <div className="project-card">
        <div className="project-text left">
          <h4 className="project-featured">Featured Project</h4>
          <h2 className="project-title">Example Project</h2>
          <p className="project-description">
            A web app for visualizing personalized Spotify data. View your top artists, top tracks, recently played tracks,
            and detailed audio information about each track. Create and save new playlists of recommended tracks based on your
            existing playlists and more.<br></br>
            <a href="https://github.com/username/project" target="_blank" rel="noreferrer">
            <FaGithub /> Code
          </a>
          <a href="https://project-live-demo.com" target="_blank" rel="noreferrer">
            <FaExternalLinkAlt /> Live Demo
          </a>
          </p>
          
        </div>
        <div className="project-image">
          <img src={project1} alt="Project 1" />
        </div>
      </div>

      
      <div className="project-card reverse">
        <div className="project-image">
          <img src={project2} alt="Project 2" />
        </div>
        <div className="project-text right">
          <h4 className="project-featured">Featured Project</h4>
          <h2 className="project-title">Example Project</h2>
          <p className="project-description">
            A web app for visualizing personalized Spotify data. View your top artists, top tracks, recently played tracks,
            and detailed audio information about each track. Create and save new playlists of recommended tracks based on your
            existing playlists and more.
            <a href="https://github.com/username/project" target="_blank" rel="noreferrer">
            <FaGithub /> Code
          </a>
          <a href="https://project-live-demo.com" target="_blank" rel="noreferrer">
            <FaExternalLinkAlt /> Live Demo
          </a>
          </p>
          
        </div>
      </div>
    </section>
{/* contact section */}
    <section className="contact-section">
      <h2 className="contact-title">Contact</h2>
      <p className="contact-text">
        I’m currently looking to join a cross-functional team
that values safeguarding people’s lives through secure and resilient systems Or have a project in
        mind? Let's connect.
      </p>
      <a href="Allam.Janeswara.rao@gmail.com" className="contact-email">
        Allam.Janeswara.rao@gmail.com
      </a>

      <div className="contact-icons">
        {/* <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram size={24} />
        </a> */}
        <a
          href="https://www.linkedin.com/in/janeswara-rao-allam- 17470225b/"
          target="_blank"
          rel="noopener noreferrer"
        >
          < FaLinkedin size={24} />
        </a>
        <a
          href="Allam.Janeswara.rao@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGoogle size={24} />
        </a>
      </div>
    </section>
    </div>

    
  )
}

export default Portfolio
