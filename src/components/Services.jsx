import { servicesCardItems } from "../data/data";

const Services = () => {
  return (
    <section className="section bg-purple-50 pb-30 md:pb-37.5" id="services">
      <div className="container">
        <p className="subtitle">Our services</p>
        <h2>What We Offer</h2>

        {/* card wrapper */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 md:mt-16 md:grid-cols-3">
          {servicesCardItems.map((i) => (
            <div
              key={i.id}
              className="rounded-lg border border-purple-300 bg-white px-5 pb-20 text-center"
            >
              {/* card icon */}

              <figure className="mx-auto w-45 max-w-max rounded-br-full rounded-bl-full bg-purple-400">
                <img src={i.icon} alt={i.title} />
              </figure>

              {/* card content */}

              <div className="mt-7 px-6">
                <h4 className="mb-3 text-xl md:text-2xl">{i.title}</h4>
                <p>{i.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
