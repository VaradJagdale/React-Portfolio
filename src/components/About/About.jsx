import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img from '../../assets/profile_img.jpeg'


const About = () => {
  return (
    <div id='about' className='about'>
      <div className="title-box">
        <h1>About me</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="about-sections">
        <div className="about-left">
          <img src={profile_img} alt="" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>I’m a Full Stack Developer from Pune, India, passionate about building modern, responsive web applications that span both frontend and backend. I’m eager to contribute my skills to innovative projects and grow as a developer.</p>
            <p>As a fresher Full Stack Developer, I bring passion, creativity, and a dedication to learning in every project I work on, building both frontend and backend solutions.</p>
          </div>
          <div className="about-skills">
            <div className="about-skill"><p>HTML & CSS</p><hr style={{ width: "70%" }} /></div>
            <div className="about-skill"><p>React JS</p><hr style={{ width: "60%" }} /></div>
            <div className="about-skill"><p>JavaScript</p><hr style={{ width: "55%" }} /></div>
            <div className="about-skill"><p>NodeJS & ExpressJS</p><hr style={{ width: "50%" }} /></div>
            <div className="about-skill"><p>MongoDB</p><hr style={{ width: "45%" }} /></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About