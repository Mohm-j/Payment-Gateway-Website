import { aboutContent } from "../data/data";
import Button from "./Button";

const About = () => {
  return (
    <section className="section" id="about">
      <div className="container grid gap-10 md:grid-cols-2 md:items-center">
        {/* about content */}
        <div className="md:order-1">
          <p className="subtitle">About us</p>
          <h2 className="mt-2 mb-4 max-w-112.5">Trusted Payment Solutions Since 2015</h2>
          {aboutContent.map((i) => (
            <p className="" key={i.id}>
              {i.text}
            </p>
          ))}
          <Button label="Read More" className="primary-btn mt-8" />
        </div>
        {/* about banner */}
        <figure>
          <img
            src="/images/about-banner.png"
            alt="about banner"
            loading="lazy"
            className="w-full"
          />
        </figure>
      </div>
    </section>
  );
};

export default About;
