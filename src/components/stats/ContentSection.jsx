import React from 'react';
import Container from '../common/Container';
import Button from '../common/Button';
import StatCard from './StatCard';
import { statsData } from '../../data/statsData';

const ContentSection = () => {
  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Text Content */}
          <div className="flex-1 text-left">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Sed ut unde <span className="text-secondary italic">perspiciatis</span> omnis iste natus
            </h2>
            <div className="space-y-4 mb-8 text-gray-600 text-lg leading-relaxed">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
                tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <p>
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris 
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in 
                reprehenderit in voluptate.
              </p>
            </div>
            <Button variant="primary" className="bg-blue-900">Read More</Button>
          </div>

          {/* Featured Image */}
          <div className="flex-1 w-full">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl skew-y-1">
              <img 
                src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=2070&auto=format&fit=crop" 
                alt="Abstract Art"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>

          {/* Stats Grid */}
          <div className="w-full lg:w-1/4 grid grid-cols-2 lg:grid-cols-1 gap-6">
            {statsData.map((stat) => (
              <StatCard key={stat.id} {...stat} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContentSection;
