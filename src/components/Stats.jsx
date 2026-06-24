import { statsItems } from "../data/data";

const Stats = () => {
  return (
    <section className="py-20">
      <div className="container flex flex-wrap items-center justify-center gap-10 md:gap-16">
        {statsItems.map((item) => (
          <div key={item.id} className="text-center">
            <h3 className="text-3xl md:text-4xl">{item.title}</h3>
            <p >{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
