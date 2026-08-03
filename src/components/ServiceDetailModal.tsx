import React from 'react';
import { X, CheckCircle2, ShieldCheck, Clock, Wrench } from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose
}) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div 
        className="bg-white rounded-lg max-w-2xl w-full border-2 border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Header */}
        <div className="bg-[#0b1c30] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 p-2 rounded-full transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-2 bg-[#fe6b00] text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded mb-3">
            ТЕХНИЧЕСКА СПЕЦИФИКАЦИЯ
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold font-['Montserrat'] leading-snug">
            {service.title}
          </h3>
          <p className="text-[#fe6b00] text-sm font-medium mt-1">
            {service.subtitle}
          </p>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-6 text-[#0b1c30]">
          
          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-xs font-extrabold text-[#0b1c30] uppercase tracking-wider font-['Montserrat']">
              Описание на технологичния процес:
            </h4>
            <p className="text-slate-700 text-sm leading-relaxed">
              {service.description}
            </p>
          </div>

          {/* Key Deliverables / Checklist */}
          <div className="bg-[#f8f9ff] border border-slate-200 p-5 rounded-lg space-y-3">
            <h4 className="text-xs font-extrabold text-[#0b1c30] uppercase tracking-wider font-['Montserrat'] flex items-center gap-2">
              <Wrench className="w-4 h-4 text-[#fe6b00]" />
              <span>Етапи на изпълнение от Миш Строй:</span>
            </h4>
            <div className="space-y-2">
              {service.details.map((detail, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-800">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#fe6b00] shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Guarantee & Pricing Cards */}
          <div className="grid sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-slate-900 text-white rounded-lg space-y-1">
              <div className="flex items-center gap-1.5 text-[#fe6b00] font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>ПИСМЕНА ГАРАНЦИЯ</span>
              </div>
              <p className="text-slate-300">
                Издаваме официален договор с гаранция от <strong className="text-white">10 до 30 години</strong>.
              </p>
            </div>

            <div className="p-4 bg-[#e5eeff] text-[#0b1c30] rounded-lg space-y-1 border border-slate-200">
              <div className="flex items-center gap-1.5 text-[#0b1c30] font-bold">
                <Clock className="w-4 h-4 text-[#fe6b00]" />
                <span>ОРИЕНТИРОВЪЧНА ЦЕНА</span>
              </div>
              <p className="text-slate-700">
                Начална цена: <strong className="text-base font-extrabold text-[#fe6b00]">{service.priceStart ? `от ${service.priceStart} ${service.unit}` : 'По запитване'}</strong>
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
