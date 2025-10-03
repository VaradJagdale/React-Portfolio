import React from 'react'
import './Hero.css'
import profile_img from '../../assets/profile_img.jpeg'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
  return (
    <div id='home' className='hero'>
      <img src={profile_img} alt="" className='profile-img' />
      <h1><span>I'm Varad Jagdale,</span> FullStack developer based in India.</h1>
      <p>I am a Fullstack developer from Pune, India, passionate about building modern, responsive web applications using both frontend and backend technologies.</p>
      <div className="hero-action">
        <div className="hero-connect"><AnchorLink className='anchor-link' offset={5} href='#contact'>Connect with me</AnchorLink></div>
        {/* <div className="hero-resume">My resume</div> */}
        <a href="https://drive.google.com/file/d/1FU5tvTrX4maGmf-R71Cde7WSFgJ32AtY/view?usp=drive_link" target='_blank' className='hero-resume'>My resume</a>
      </div>
    </div>
  )
}

export default Hero