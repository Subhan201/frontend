
import "./AboutUS.css";

import aboutimg from "../../assets/about.png";
import abouticon from "../../assets/play-icon.png";
const AboutUs = () => {
  return (
    <div className="about">
      <div className="about-left">
        <img src={aboutimg} alt="" className="about-img" />
        <img src={abouticon} alt="" className="play-icon"/>
      </div>
      <div className="about-right">
        <h3>About University</h3>
        <h2>Dream comes true Dont Waste time</h2>
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rerum nobis
          doloremque dicta! Molestiae distinctio cum ea odit, nemo cumque eos
          inventore doloribus illum sapiente suscipit dolorem.
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptas
          consectetur, ducimus recusandae labore cumque sit alias quibusdam
          facilis, laudantium provident asperiores. Mollitia architecto quia
          iusto, maxime earum dolorem nam reiciendis!
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur
          voluptatibus sunt consectetur iste veniam eum asperiores reiciendis
          quos hic, sint tempore repellendus dolor, nemo, placeat amet sit
          corrupti. Eligendi illo qui, repellendus iste eveniet laudantium
          numquam vel ducimus error omnis? Minima ullam ratione facere!
          Provident.
        </p>
      </div>
    </div>
  );
};

export default AboutUs;
