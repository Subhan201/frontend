import AboutUs from "./Components/About-us/AboutUs";
import Campus from "./Components/Campus/Campus";
import Hero from "./Components/Hero/Hero";
import Navbar from "./Components/Navbar/Navbar";
import Programs from "./Components/Programs/Programs";
import Testimonials from "./Components/Testimonials/Testimonials";
import Title from "./Components/Title/Title";

function App() {
  return (
    <>
      <Navbar />
      <Hero />

      <div className="container">
        <Title subtitle="OUR PROGRAM" title="What we offer" />
        <Programs />

        <AboutUs />
        
        <Title subtitle="Gallary" title="Campus Photos" />
        <Campus/>
        <Title subtitle="Testimonials" title="What student says" />
        <Testimonials/>
      </div>
    </>
  );
}

export default App;
