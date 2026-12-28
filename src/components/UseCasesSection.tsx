const cases = [
  {
    title: "Emergency services",
    description:
      "Give rescue teams the PIN for the closest entrance to a large building.",
    position: "object-left",
  },
  {
    title: "Last-mile delivery",
    description:
      "Guide a courier to the right gate when several buildings share an address.",
    position: "object-center",
  },
  {
    title: "Precise navigation",
    description:
      "Show a friend exactly where a trail starts along a winding country road.",
    position: "object-right",
  },
];

export function UseCasesSection() {
  return (
    <section
      id="use-cases"
      className="mx-auto max-w-[1200px] scroll-mt-12 px-6 py-16 lg:py-24"
    >
      <h2 className="text-heading text-center font-semibold text-balance">
        Bharat PIN in action
      </h2>
      <p className="text-muted-foreground mx-auto mt-3 max-w-xl text-center text-lg text-balance">
        A few metres can make all the difference when someone is trying to
        reach you.
      </p>
      <div className="mt-9 grid gap-9 md:grid-cols-3 md:gap-6 lg:mt-12">
        {cases.map(({ title, description, position }) => (
          <article key={title} className="mx-auto max-w-md">
            {/* Each scene occupies one square of the same panoramic illustration. */}
            <div className="flex aspect-5/4 items-center overflow-hidden rounded-3xl">
              <img
                src="/use-cases.webp"
                alt=""
                loading="lazy"
                width={724}
                height={724}
                className={`aspect-square w-full object-cover ${position}`}
              />
            </div>
            <h3 className="text-subheading mt-5 font-semibold">{title}</h3>
            <p className="text-muted-foreground mt-2 text-pretty">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
