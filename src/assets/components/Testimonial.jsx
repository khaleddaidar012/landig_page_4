import React from "react";
import ProfilePic from "../../assets/john-doe-image.png";
import { AiFillStar } from "react-icons/ai";

const Testimonial = () => {
    return (
    <div className="work-section-wrapper">
        <div className="work-section-top">
            <p className="primary-subheading">Testimonial</p>
            <h1 className=" primary-heading">What They Are Saying</h1>
            <p className="primary-text">
            Lorem ipsum dolor sit amet consectetur. Non tincidunt magna non et
            elit. Dolor turpis molestie dui magnis facilisis at fringilla quam
            </p>
        </div>
        <div className="testimonial-section-bottom">
            <img src={ProfilePic} alt="" />
            <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Temporibus, repellendus! Modi perspiciatis, totam ipsa commodi aliquam vitae quo nostrum aut incidunt enim ducimus tenetur impedit omnis cupiditate delectus sequi autem
            </p>
            <div className="testimonials-stars-container">
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                <AiFillStar />
                
            </div>
            <h2>Johan Doe</h2>
            
        </div>
    </div>
    )
}

export default Testimonial