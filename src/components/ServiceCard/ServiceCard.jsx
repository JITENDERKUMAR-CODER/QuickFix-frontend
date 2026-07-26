import "./ServiceCard.css";
import { FaBolt, FaFaucet, FaSnowflake, FaPaintRoller, FaBroom, FaHammer } from "react-icons/fa6";

const services = [
  { title: "Electrician", icon: <FaBolt /> },
  { title: "Plumber", icon: <FaFaucet /> },
  { title: "AC Repair", icon: <FaSnowflake /> },
  { title: "Painting", icon: <FaPaintRoller /> },
  { title: "Cleaning", icon: <FaBroom /> },
  { title: "Carpenter", icon: <FaHammer /> },
];

const ServiceCard = () => {
  return (
    <section className="services-section">
      <h2>Popular Services</h2>
      <p>Choose from our most requested home services.</p>

      <div className="service-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <button>Book Now</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServiceCard;