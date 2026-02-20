import React from 'react';

const About = () => {
  return (
    <div className="about">
      <h1 className="display-4 mb-4">About Me</h1>
      <div className="row">
        <div className="col-md-8">
          <p className="lead">
            I'm a developer with experience in building web applications using React, Node.js, and modern JavaScript.
            I love solving problems and creating user-friendly experiences.
          </p>
          <p>
            With a background in design and development, I bridge the gap between visual appeal and technical feasibility.
            When I'm not coding, you can find me hiking or reading sci-fi novels.
          </p>
        </div>
        <div className="col-md-4">
          <div className="card p-3">
            <h5>Skills</h5>
            <ul className="list-unstyled">
              <li>React</li>
              <li>JavaScript (ES6+)</li>
              <li>Node.js</li>
              <li>Bootstrap</li>
              <li>Responsive Design</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;