import React from "react";
import AboutBackground from "../../assets/about-background.png";
import AboutBackgroundImage from "../../assets/about-background-image.png";
import { BsFillPlayCircleFill } from "react-icons/bs";
import "./about.css"
const About = () => {
    return (
    <div className="about-section-container">
        <div className="about-background-image-container">
            <img src={AboutBackground} alt="" />
        </div>
        <div className="about-background-image-container">
            <img className="second" src={AboutBackgroundImage} alt="" />
        </div>
        
        <div className="about-section-text-container">
            <p className="primary-subheading">About</p>
            <h1 className="primary-heading">
                Food Is An Important Part Of A Balanced Diet
            </h1>
            <p className="primary-text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Et facilis reiciendis ducimus veritatis necessitatibus in, aliquam laudantium debitis repellendus. Nesciunt illum exercitationem maxime eius explicabo commodi quaerat suscipit, quis corrupti?</p>
            <p>          Non tincidunt magna non et elit. Dolor turpis molestie dui magnis
            facilisis at fringilla quam.</p>
            <div className="about-buttons-container">
                <button className="secondary-button">Learn More</button>
                <button className="watch-video-button">
                    <BsFillPlayCircleFill /> Watch Video
                </button>
            </div>
        </div>
    </div>
    )
}

export default About