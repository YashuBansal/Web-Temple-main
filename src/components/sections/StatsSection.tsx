import { useEffect, useState } from "react";

const stats = [
  { number: 500, suffix: "+", label: "Projects Completed", description: "Successfully delivered projects" },
  { number: 50, suffix: "+", label: "Expert Team", description: "Skilled developers & designers" },
  { number: 8, suffix: "+", label: "Years Experience", description: "In the industry" },
  { number: 98, suffix: "%", label: "Client Satisfaction", description: "Happy clients worldwide" },
  { number: 15, suffix: "+", label: "Countries Served", description: "Global reach" },
  { number: 24, suffix: "/7", label: "Support", description: "Always available" }
];

function CountUp({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, duration]);

  return <span>{count}</span>;
}

export function StatsSection() {
  return (
    <section className="section-padding bg-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-40 h-40 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-60 h-60 bg-secondary rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-primary">Numbers That Speak</span>
          </h2>
          <p className="text-xl text-background max-w-3xl mx-auto">
            Our track record demonstrates our commitment to excellence and the trust 
            our clients place in us to deliver outstanding results.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={stat.label}
              className="text-center card-glass p-6 hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl lg:text-5xl font-bold text-gradient-primary mb-2">
                <CountUp end={stat.number} duration={2000} />
                <span>{stat.suffix}</span>
              </div>
              <div className="text-lg font-semibold mb-1">{stat.label}</div>
              <div className="text-sm text-muted-foreground">{stat.description}</div>
            </div>
          ))}
        </div>

        {/* Achievement Highlights */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center card-glass p-8 hover-lift">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-2xl">🏆</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Industry Recognition</h3>
            <p className="text-muted-foreground">
              Awarded "Best Digital Agency" for three consecutive years
            </p>
          </div>

          <div className="text-center card-glass p-8 hover-lift">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-2xl">🌟</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Client Excellence</h3>
            <p className="text-muted-foreground">
              Maintaining 98% client satisfaction rate across all projects
            </p>
          </div>

          <div className="text-center card-glass p-8 hover-lift">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-2xl">🚀</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Innovation Leader</h3>
            <p className="text-muted-foreground">
              Pioneering cutting-edge solutions in AI and cloud technology
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}