import React from 'react'
import "./Hero.css"
import arrow_btn from '../../assets/arrow_btn.png'
import play_icon from '../../assets/play_icon.png'
import pause_icon from '../../assets/pause_icon.png'

const Hero = ({ heroData, heroCount, setHeroCount, playStatus, setPlayStatus }) => {
  return (
    <div className='hero'>
      <div className="hero-text">
        <p>{heroData.text1}</p>
        <p>{heroData.text2}</p>
      </div>
      <div className="hero-explore">
        <p>Explore the features</p>
        <img src={arrow_btn} alt="arrowbtn" />
      </div>
      <div className="hero-dot-play">
        <ul className="hero-dots">
          {[0, 1, 2].map((index) => (
            <li
              key={index}
              onClick={() => setHeroCount(index)}
              className={heroCount === index ? "hero-dot orange" : "hero-dot"}
            />
          ))}
        </ul>
        <div className="hero-play">
          <img
            onClick={() => setPlayStatus(prev => !prev)}
            src={playStatus ? pause_icon : play_icon}
            alt="play toggle"
          />
          <p>{playStatus ? "Hide the video" : "See the video"}</p>
        </div>
      </div>
    </div>
  )
}

export default Hero
