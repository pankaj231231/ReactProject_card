import React, { useRef } from 'react';
import Card from './Card';

export interface CardData {
  id: number;
  clientName: string;
  clientRole: string;
  clientImage: string;
  testimonial: string;
  companyName: string;
  companyLogo?: string;
  backgroundColor?: string;
}

interface CardContainerProps {
  cards: CardData[];
}

const CardContainer: React.FC<CardContainerProps> = ({ cards }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      const newScrollLeft = scrollContainerRef.current.scrollLeft + 
        (direction === 'left' ? -scrollAmount : scrollAmount);
      
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex items-start justify-between">
            <div className="max-w-xl">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                What client says
              </h1>
              <p className="text-gray-600 text-base leading-relaxed">
                Bootstrap code with a well-organized Figma file to design and develop your next website in minutes.
              </p>
            </div>
            
            {/* Navigation Arrows */}
            <div className="hidden md:flex gap-3">
              <button
                onClick={() => scroll('left')}
                className="w-12 h-12 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center hover:border-blue-500 hover:text-blue-500 transition-all duration-200 shadow-sm"
                aria-label="Previous"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => scroll('right')}
                className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-all duration-200 shadow-sm"
                aria-label="Next"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Cards Container */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {cards.map((card) => (
            <div key={card.id} className="flex-none w-full md:w-[calc(33.333%-16px)] snap-start">
              <Card
                clientName={card.clientName}
                clientRole={card.clientRole}
                clientImage={card.clientImage}
                testimonial={card.testimonial}
                companyName={card.companyName}
                companyLogo={card.companyLogo}
                backgroundColor={card.backgroundColor}
              />
            </div>
          ))}
        </div>

        {/* Empty State */}
        {cards.length === 0 && (
          <div className="text-center py-20">
            <div className="inline-block p-8 bg-white rounded-2xl border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No testimonials yet</h3>
              <p className="text-gray-500">Add some client testimonials to get started!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CardContainer;
