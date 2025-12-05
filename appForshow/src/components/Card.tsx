import React from 'react';

interface CardProps {
  clientName: string;
  clientRole: string;
  clientImage: string;
  testimonial: string;
  companyName: string;
  companyLogo?: string;
  backgroundColor?: string;
}

const Card: React.FC<CardProps> = ({ 
  clientName,
  clientRole,
  clientImage,
  testimonial,
  companyName,
  companyLogo,
  backgroundColor = '#FFF5E6'
}) => {
  return (
    <div 
      className="rounded-3xl p-8 shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col justify-between"
      style={{ backgroundColor }}
    >
      {/* Client Info */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <img 
            src={clientImage} 
            alt={clientName}
            className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
          />
          <div>
            <h3 className="font-semibold text-gray-900 text-base">
              {clientName}
            </h3>
            <p className="text-sm text-gray-600">
              {clientRole}
            </p>
          </div>
        </div>

        {/* Testimonial */}
        <p className="text-gray-800 text-sm leading-relaxed mb-8">
          "{testimonial}"
        </p>
      </div>

      {/* Company Logo/Name */}
      <div className="mt-auto">
        {companyLogo ? (
          <img 
            src={companyLogo} 
            alt={companyName}
            className="h-6 object-contain"
          />
        ) : (
          <p className="font-bold text-lg text-gray-700">
            {companyName}
          </p>
        )}
      </div>
    </div>
  );
};

export default Card;
