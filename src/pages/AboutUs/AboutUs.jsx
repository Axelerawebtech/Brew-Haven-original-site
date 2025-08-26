import React from 'react';
import { motion } from 'framer-motion';

const AboutUs = () => {
  return (
    <section className="min-h-screen bg-[#241D1D] px-6 py-12 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mt-20 pt-20">
        
        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Welcome to <span className="text-[#E9E4D8]">Namo House Brews & Beyond</span>..!
          </h1>

          <p className="text-lg text-[#E9E4D8] mb-4">
            Where every sip tells a story. We are an emerging cafe brand, dedicated to crafting
            premium coffee and refreshing bubble tea experiences that delight and connect communities.
          </p>

          <p className="text-lg text-[#E9E4D8] mb-4">
            Our vision is to grow into a thriving cafe chain, bringing people together through quality
            beverages and inviting spaces.
          </p>

          <p className="text-lg text-[#E9E4D8]">
            Whether you crave the bold richness of expertly brewed coffee or the fun, flavorful
            indulgence of bubble tea, we have something for everyone. Join us as we embark on this
            journey, brewing connections one cup at a time.
          </p>
        </motion.div>

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full"
        >
          <div className="relative group overflow-hidden rounded-xl shadow-lg">
            <img
              src="./img-5.jpg" // <- Update this path to your actual image
              alt="Namo House"
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-500"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
