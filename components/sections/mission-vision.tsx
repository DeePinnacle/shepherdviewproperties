import { Compass, Eye } from "lucide-react";
import { missionVisionContent } from "@/lib/content/about";

const itemIcons = {
  mission: Compass,
  vision: Eye,
} as const;

/** Shows the company mission and vision once approved content is available. */
export default function MissionVision() {
  const isDevelopment = process.env.NODE_ENV !== "production";
  const items = missionVisionContent.items.filter(
    (item) => item.description || isDevelopment,
  );

  if (items.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="mission-vision-title"
      className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-9 max-w-2xl sm:mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-orange sm:text-sm">
            {missionVisionContent.eyebrow}
          </p>
          <h2
            className="font-heading text-4xl font-semibold leading-tight tracking-[-0.03em] text-brand-navy sm:text-5xl"
            id="mission-vision-title"
          >
            {missionVisionContent.heading}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {items.map((item, index) => {
            const Icon = itemIcons[item.id];
            const isVision = item.id === "vision";

            return (
              <article
                className={`relative min-h-64 overflow-hidden border p-6 sm:p-8 lg:min-h-72 lg:p-10 ${
                  isVision
                    ? "border-brand-navy bg-brand-navy text-white"
                    : "border-brand-navy/10 bg-brand-ivory text-brand-navy"
                }`}
                key={item.id}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -right-4 -top-8 font-heading text-[9rem] font-semibold leading-none ${
                    isVision ? "text-white/[0.04]" : "text-brand-navy/[0.04]"
                  }`}
                >
                  0{index + 1}
                </span>
                <div className="relative flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <span
                      className={`grid h-12 w-12 place-items-center border ${
                        isVision
                          ? "border-white/20 text-brand-orange-logo"
                          : "border-brand-navy/10 text-brand-orange"
                      }`}
                    >
                      <Icon aria-hidden="true" size={22} strokeWidth={1.6} />
                    </span>
                    <span
                      className={`h-px w-12 ${
                        isVision ? "bg-brand-orange-logo" : "bg-brand-orange"
                      }`}
                    />
                  </div>
                  <h3
                    className={`mt-10 font-heading text-3xl font-semibold sm:text-4xl ${
                      isVision ? "text-white" : "text-brand-navy"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-4 max-w-lg text-base leading-7 ${
                      isVision ? "text-white/75" : "text-muted-foreground"
                    }`}
                  >
                    {item.description ?? missionVisionContent.placeholder}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
