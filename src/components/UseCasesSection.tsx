import { Hospital, Package, NavigationVertical } from "lucide-react";

export function UseCasesSection() {
  return (
    <section
      id="use-cases"
      className="py-12"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-12">
          <h2 className="text-heading font-semibold text-center text-balance mb-4">
            Transforming Industries
          </h2>
          <p className="text-muted-foreground text-center text-pretty max-w-2xl mx-auto">
            Transforming how India navigates, delivers, and coordinates across
            diverse sectors and industries
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: <Hospital className="h-6 w-6" />,
              title: "Emergency Services",
              description:
                "Quick location sharing for ambulances and rescue teams",
            },
            {
              icon: <Package className="h-6 w-6" />,
              title: "Delivery Optimization",
              description: "Accurate last-mile delivery to exact locations",
            },
            {
              icon: <NavigationVertical className="h-6 w-6" />,
              title: "Accurate Navigation",
              description:
                "Navigate to precise spots without traditional addresses",
            },
          ].map((useCase, index) => (
            <div
              key={index}
              className="rounded-2xl bg-electric-blue/16 p-6"
            >
              <div className="mb-12">
                {useCase.icon}
              </div>
              <h3 className="mb-2 text-subheading font-semibold text-balance">{useCase.title}</h3>
              <p className="text-muted-foreground">{useCase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
