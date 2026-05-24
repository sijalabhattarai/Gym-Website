
const Testimonials = () => {
  const testimonials = [
    {
      name: "Jennifer Smith",
      role: "Busy Professional",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      quote: "FitZone transformed my life! The trainers are incredible and the community is so supportive. I've never been stronger or more confident."
    },
    {
      name: "David Wilson",
      role: "Former Athlete",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      quote: "After my sports career ended, FitZone helped me find my passion for fitness again. The variety of classes keeps me motivated every day."
    },
    {
      name: "Lisa Rodriguez",
      role: "New Mom",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      quote: "The flexible class schedule and childcare services made it possible for me to prioritize my health. I'm in the best shape of my life!"
    }
  ];

  return (
    <section className="py-20 bg-gray-900 dark:bg-gray-950 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            What Our Members Say
          </h2>
          <p className="text-xl text-gray-300 dark:text-gray-200 max-w-3xl mx-auto">
            Real stories from real people who transformed their lives at FitZone
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-800 dark:bg-gray-900 p-8 rounded-lg shadow-xl border border-gray-700 dark:border-gray-800">
              <div className="flex items-center mb-6">
                <img 
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="text-xl font-bold text-white">{testimonial.name}</h4>
                  <p className="text-orange-500">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-300 dark:text-gray-200 leading-relaxed italic">
                "{testimonial.quote}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
