import React from "react";
import "./App.css";

function App() {
  return (
    <div className="portfolio">
      <header className="header">
        <h1>Ungur Sravani</h1>
        <p>Front-End Developer | React | JavaScript | Django</p>
        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I’m a front-end developer passionate about creating clean, responsive,
          and user-friendly web applications using React, JavaScript, and Django.
          I enjoy solving problems, learning new technologies, and working on
          real-world projects.
        </p>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>Pre-Owned Student Merchandise Platform</h3>
          <p>
            Developed a Django-based web app for students to buy and sell used
            items. Features include authentication, product listing, and search
            functionality with MySQL integration.
          </p>
        </div>

        <div className="project-card">
          <h3>Autonomous Drone Landing Scene Recognition</h3>
          <p>
            Built a deep learning model using ResNeXt50 for drone landing scene
            classification. Used transfer learning and ensemble techniques to
            enhance accuracy and reliability.
          </p>
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>Email: <a href="mailto:sravaniungur@gmail.com">sravaniungur@gmail.com</a></p>
        <p>LinkedIn: <a href="https://www.linkedin.com/in/ungur-sravani-81b3842a7" target="_blank" rel="noreferrer">linkedin.com/in/ungur-sravani-81b3842a7</a></p>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Ungur Sravani — Built with React</p>
      </footer>
    </div>
  );
}

export default App;
