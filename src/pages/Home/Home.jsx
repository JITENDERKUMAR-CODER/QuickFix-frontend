const Home = () => {
  return (
    <div style={{ marginTop: "120px", textAlign: "center" }}>
      <h1>Welcome to QuickFix</h1>
      <p>Your Trusted Home Service Platform</p>
    </div>
  );
};

export default Home;
import Hero from "../../components/Hero/Hero";

const Home = () => {
  return (
    <>
      <Hero />
    </>
  );
};

export default Home;
import Hero from "../../components/Hero/Hero";
import ServiceCard from "../../components/ServiceCard/ServiceCard";

const Home = () => {
  return (
    <>
      <Hero />
      <ServiceCard />
    </>
  );
};

export default Home;
import Hero from "../../components/Hero/Hero";
import ServiceCard from "../../components/ServiceCard/ServiceCard";
import HowItWorks from "../../components/HowItWorks/HowItWorks";

const Home = () => {
  return (
    <>
      <Hero />
      <ServiceCard />
      <HowItWorks />
    </>
  );
};

export default Home;