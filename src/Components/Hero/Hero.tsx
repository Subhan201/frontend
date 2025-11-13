import "./Hero.css";
import arrow_icon from '../../assets/dark-arrow.png'

const Hero = () => {
  return (
    <div className="hero container">
      <div className="hero-text">
        <h1>We Ensure better education for better World</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse beatae
          id quisquam laboriosam, debitis consequuntur ab perferendis magni!
          Dolore sint optio voluptatum?
        </p>
        <button className="btn">Explore more<img src={arrow_icon} alt=""/></button>
      </div>
    </div>
  );
};

export default Hero;
