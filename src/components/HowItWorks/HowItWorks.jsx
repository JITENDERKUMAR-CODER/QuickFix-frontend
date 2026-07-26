import "./HowItWorks.css";
import { FaSearch, FaCalendarCheck, FaHouse } from "react-icons/fa6";

const steps = [
  {
    icon: <FaSearch />,
    title: "Choose a Service",
    description: "Browse from a wide range of verified home services."
  },
  {
    icon: <FaCalendarCheck />,
    title: "Book Instantly",
    description: "Select your preferred date and time in just a few clicks."
  },
  {
    icon: <FaHouse />,
    title: "Service at Home",
    description: "Our verified professionals arrive at your doorstep."
  }
];

const HowItWorks = () => {
  return (
    <section className="how-section">
      <h2>How QuickFix Works</h2>
      <p>Book a trusted professional in just 3 simple steps.</p>

      <div className="steps-container">
        {steps.map((step, index) => (
          <div className="step-card" key={index}>
            <div className="step-icon">{step.icon}</div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;