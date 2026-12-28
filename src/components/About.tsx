export function About() {
  return (
    <section id="about" className="py-12">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="bg-muted grid gap-8 rounded-4xl px-6 py-12 md:px-12 md:py-24 lg:grid-cols-2 lg:gap-12">
          <h2 className="text-heading font-semibold text-balance">
            Inspired by Innovation, Built for India
          </h2>
          <div className="text-muted-foreground space-y-6 text-pretty">
            <p>
              Bharat-Pin is an{" "}
              <span className="text-foreground font-semibold">
                open-source initiative
              </span>{" "}
              inspired by DIGIPIN, designed to solve the challenge of
              unstructured addressing in India. My system provides a
              standardized, digital approach to location identification that
              works seamlessly across urban and rural areas.
            </p>
            <p>
              By offering{" "}
              <span className="text-foreground font-semibold">
                "Address as a Service"
              </span>{" "}
              for both public and private use, Bharat PIN aims to modernize how
              we think about location addressing in the digital age, making it
              more accessible, accurate, and efficient for everyone.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
