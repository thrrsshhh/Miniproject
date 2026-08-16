import "./Companies.css";

function Companies() {
  const companies = [
    "Amazon",
    "Walmart",
    "HBO",
    "Vanguard",
    "TIME",
    "Levi's",
  ];

  return (
    <section className="companies">

      <div className="company-list">
        {companies.map((company) => (
          <span key={company}>{company}</span>
        ))}
      </div>
    </section>
  );
}

export default Companies;