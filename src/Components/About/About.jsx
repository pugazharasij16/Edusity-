import React from 'react'
import './About.css'
import about_img from '../../assets/about_img.png'
import play_icon from '../../assets/play_icon.png' 

const About = () => {
  return (
    <div className="about">

      <div className="about-left">
        <img src={about_img} alt="About University" className="about_img" />
        <img src={play_icon} alt="Play Icon" className="play_icon" />
      </div>

      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Nurturing Tomorrow's Leaders Today</h2>

        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, earum explicabo reprehenderit eligendi reiciendis dolor deleniti porro hic quo magni quasi dicta.
        </p>

        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus dolor ab eaque aliquam. Sit dolores temporibus perspiciatis animi eos.
        </p>

        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt nam provident repudiandae quam quibusdam, a quas laudantium debitis obcaecati nemo vitae.
        </p>

      </div>

    </div>
  )
}

export default About