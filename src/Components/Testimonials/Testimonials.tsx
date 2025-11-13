import "./Testimonials.css";
import user_1 from "../../assets/user-1.png";
import user_2 from "../../assets/user-2.png";
import user_3 from "../../assets/user-3.png";
import user_4 from "../../assets/user-4.png";
import next_icon from "../../assets/next-icon.png";
import back_icon from "../../assets/back-icon.png";
const Testimonials = () => {
  return (
    <div className="Testimonials">
      <img src={next_icon} alt=""  className="next_icon"/>
      <img src={back_icon} alt=""  className="back_icon"/>
      <div className="slider">
        <ul>
          <li>
            <div className="slide">
              <div className="user_info">
                <img src={user_1} alt="" />
                <div>
                  <h3>Willam Jackson</h3>
                  <span>Edusity,USA</span>
                </div>
              </div>
            </div>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Cupiditate laboriosam, similique ipsam quae consequatur labore?
            </p>
          </li>
          <li>
            <div className="slide">
              <div className="user_info">
                <img src={user_2} alt="" />
                <div>
                  <h3>Harry Brook</h3>
                  <span>Edusity,ERoup</span>
                </div>
              </div>
            </div>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Cupiditate laboriosam, similique ipsam quae consequatur labore?
            </p>
          </li>
          <li>
            <div className="slide">
              <div className="user_info">
                <img src={user_3} alt="" />
                <div>
                  <h3>Ben Stokes</h3>
                  <span>Edusity,England</span>
                </div>
              </div>
            </div>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Cupiditate laboriosam, similique ipsam quae consequatur labore?
            </p>
          </li>
          <li>
            <div className="slide">
              <div className="user_info">
                <img src={user_4} alt="" />
                <div>
                  <h3>Subhan Muneer</h3>
                  <span>Edusity,Pak</span>
                </div>
              </div>
            </div>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Cupiditate laboriosam, similique ipsam quae consequatur labore?
            </p>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Testimonials;
