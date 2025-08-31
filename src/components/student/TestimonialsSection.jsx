import React from 'react';
import { assets, dummyTestimonial } from '../../assets/assets';

const TestimonialsSection = () => {
  return (
    <div className='w-full bg-gray-50 py-14 px-4 md:px-10 text-center'>
      <h2 className='text-3xl font-medium text-gray-800 mb-4'>Testimonials</h2>
      <p className='text-gray-600 text-base leading-relaxed mb-10 max-w-3xl mx-auto'>
        Hear from our learners as they share their journeys of transformation, success, and how our
        platform has made a difference in their lives.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {dummyTestimonial.map((testimonial, index) => (
          <div
            key={index}
            className='text-sm text-left border border-gray-200 rounded-lg bg-white shadow-md overflow-hidden p-6 
                       transform transition duration-300 ease-in-out hover:scale-105 hover:shadow-xl 
                       hover:border-red-500 hover:bg-red-50'
          >
            <div className='flex items-center gap-4 mb-4'>
              <img
                className='h-12 w-12 rounded-full object-cover'
                src={testimonial.image}
                alt={testimonial.name}
              />
              <div>
                <h1 className='text-lg font-medium text-gray-800'>{testimonial.name}</h1>
                <p className='text-gray-600'>{testimonial.role}</p>
              </div>
            </div>

            <div className='mt-2'>
              <div className='flex gap-1 mb-3'>
                {[...Array(5)].map((_, i) => (
                  <img
                    key={i}
                    className='h-5'
                    src={i < Math.floor(testimonial.rating) ? assets.star : assets.star_blank}
                    alt='star'
                  />
                ))}
              </div>
              <p className='text-gray-600 italic'>" {testimonial.feedback} "</p>
            </div>
            <a href="#" className='text-red-600 underline px-5 block mt-4 hover:text-red-800 transition'>Read more</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialsSection;