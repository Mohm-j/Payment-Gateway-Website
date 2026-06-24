import { etuItems } from "../data/data";

const EasyToUse = () => {
  return (
    <section className="section mb-30 md:mb-37.5">
      <div className="container grid gap-12 md:grid-cols-2 md:items-center">
        {/* etu content */}
        <div>
          <p className="subtitle">Easy to Use</p>
          <h2>Payments Made Simple</h2>
          <p className="mt-3 mb-5">
            No complicated steps. No technical knowledge required. Just sign up,
            link your payment method, and start sending or receiving money.
            We’ve built our platform with user-friendliness as a top priority,
            so anyone can get started in minutes.
          </p>
          <ol className="list-decimal px-6 grid gap-2">
            {etuItems.map(item=>(
                <li key={item.id}>
                    <p>{item.text}</p>
                </li>
            ))}
          </ol>
        </div>
        {/* etu banner */}
        <figure>
            <img src="/images/etu-banner.jpg" alt="easy to use banner" />
        </figure>
      </div>
    </section>
  );
};

export default EasyToUse;
