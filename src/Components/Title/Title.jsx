import React from 'react'
import './Title.css'

const Title = ({ subTitle, title }) => {
  return (

    <div className="title">
      <center>


      <p>{subTitle}</p>
      <h2>{title}</h2>
      </center>
    </div>
  )
}

export default Title;