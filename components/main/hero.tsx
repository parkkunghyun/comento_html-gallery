import { GradientCard } from "@/components/ui/gradient-card";

const cards = [
  {
    badgeText: "Open / Invite-priority",
    badgeColor: "#F59E0B",
    title: "Companies",
    description:
      "Build teams of highly motivated tech-professionals across the globe, with projects across all industries.",
    ctaText: "Start hiring",
    ctaHref: "#",
    imageUrl:
      "https://images.unsplash.com/photo-1556761175-129418cb2dfe?auto=format&fit=crop&w=800&q=80",
    gradient: "orange" as const,
  },
  {
    badgeText: "Open for applications",
    badgeColor: "#4B5563",
    title: "Builders",
    description:
      "Work on your own terms in a motivating and healthy environment. You will earn tokens too.",
    ctaText: "Apply now",
    ctaHref: "#",
    imageUrl:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
    gradient: "gray" as const,
  },
  {
    badgeText: "Invite only",
    badgeColor: "#8B5CF6",
    title: "Scouts",
    description:
      "Utilize your network to refer new members and companies, and earn ownership through referrals.",
    ctaText: "Request invite",
    ctaHref: "#",
    imageUrl:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    gradient: "purple" as const,
  },
  {
    badgeText: "Invite only",
    badgeColor: "#10B981",
    title: "Partners",
    description:
      "Offer direct access to your portfolio companies, community, or customers with a partner program.",
    ctaText: "Get in touch",
    ctaHref: "#",
    imageUrl:
      "https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&w=800&q=80",
    gradient: "green" as const,
  },
];

export function Hero() {
  return (
    <section className="w-full bg-zinc-50 dark:bg-black">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-10">
          <header className="flex flex-col gap-4">
            <p className="text-sm font-medium text-foreground/70">
              Build faster with reusable UI
            </p>
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              A modern hero section powered by Gradient Cards
            </h1>
            <p className="max-w-2xl text-pretty text-base leading-7 text-foreground/70 sm:text-lg">
              This block lives in <code>components/main/hero</code> and is used
              on the landing page. Swap data, links, and images freely.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {cards.map((card, index) => (
              <GradientCard
                key={index}
                badgeText={card.badgeText}
                badgeColor={card.badgeColor}
                title={card.title}
                description={card.description}
                ctaText={card.ctaText}
                ctaHref={card.ctaHref}
                imageUrl={card.imageUrl}
                gradient={card.gradient}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

