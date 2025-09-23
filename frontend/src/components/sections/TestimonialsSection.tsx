import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    title: "CEO, TechStart Inc.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612c3b4?w=100&h=100&fit=crop&crop=face",
    content: "HyperLink InfoSystem transformed our digital presence completely. Their team's expertise in modern web technologies helped us achieve a 300% increase in user engagement.",
    rating: 5,
    company: "TechStart Inc."
  },
  {
    name: "Michael Chen",
    title: "CTO, FinanceFlow",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    content: "The mobile app they developed for us exceeded all expectations. Clean code, beautiful design, and seamless functionality. Our customers love it!",
    rating: 5,
    company: "FinanceFlow"
  },
  {
    name: "Emily Rodriguez",
    title: "Founder, EcoMarket",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    content: "Working with HyperLink was a game-changer. They understood our vision and delivered a solution that perfectly aligned with our business goals.",
    rating: 5,
    company: "EcoMarket"
  },
  {
    name: "David Thompson",
    title: "Marketing Director, GlobalTech",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    content: "Their digital marketing strategy helped us reach new markets and increase our ROI by 250%. Highly recommended for any business looking to grow online.",
    rating: 5,
    company: "GlobalTech"
  },
  {
    name: "Lisa Wang",
    title: "Product Manager, HealthTech Solutions",
    image: "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?w=100&h=100&fit=crop&crop=face",
    content: "The UI/UX design they created for our healthcare platform is intuitive and beautiful. Patient satisfaction scores improved significantly after the redesign.",
    rating: 5,
    company: "HealthTech Solutions"
  },
  {
    name: "James Wilson",
    title: "VP of Technology, RetailPlus",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face",
    content: "Their cloud migration services saved us 40% on infrastructure costs while improving performance. The team's expertise is unmatched.",
    rating: 5,
    company: "RetailPlus"
  }
];

export function TestimonialsSection() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            What Our <span className="text-primary">Clients Say</span>
          </h2>
          <p className="text-xl text-foreground max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients 
            have to say about their experience working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.name}
              className="card-glass-secondary p-8 hover-lift relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                <Quote className="h-4 w-4 text-primary" />
              </div>

              {/* Stars */}
              <div className="flex space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-background mb-6 italic">
                "{testimonial.content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center space-x-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-border"
                />
                <div>
                  <div className="font-semibold text-background">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.title}</div>
                  <div className="text-sm text-primary">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        {/* <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-8 card-glass px-8 py-6 rounded-2xl">
            <div className="text-center">
              <div className="text-3xl font-bold text-gradient-primary">4.9/5</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <div className="text-3xl font-bold text-gradient-secondary">200+</div>
              <div className="text-sm text-muted-foreground">Happy Clients</div>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <div className="text-3xl font-bold text-gradient-accent">100%</div>
              <div className="text-sm text-muted-foreground">Repeat Business</div>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}