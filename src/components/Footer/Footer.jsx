import React from 'react'
import './Footer.css'
import user_icon from '../../assets/user_icon.svg'

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-top">
        <div className="footer-top-left">
          <h1 className='logo'>Varad</h1>
          <p>I am a passionate Full Stack Developer eager to contribute my skills in building modern web applications and grow through hands-on industry experience.</p>
        </div>
        <div className="footer-top-right">
          <div className="footer-email-input">
            <img src={user_icon} alt="" />
            <input type="email" placeholder='Enter your email' />
          </div>
          <a href='https://drive.google.com/file/d/1FU5tvTrX4maGmf-R71Cde7WSFgJ32AtY/view?usp=drive_link' target='_blank' className="footer-resume">My resume</a>
        </div>
      </div>
      <hr />
      <div className="footer-bottom">
        <p className="footer-bottom-left">© 2025 Varad Jagdale. All rights reserved.</p>
        <div className="footer-bottom-right">
          <p>Term of Services</p>
          <p>Privacy Policy</p>
          <p>Connect with me</p>
        </div>
      </div>
    </div>
  )
}

export default Footer