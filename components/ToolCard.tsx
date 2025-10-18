
import React from 'react';

interface ToolCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}

const ToolCard: React.FC<ToolCardProps> = ({ icon, title, description, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-slate-800 rounded-xl p-6 border border-slate-700 cursor-pointer group hover:bg-slate-700 hover:border-sky-500 transition-all duration-300 transform hover:-translate-y-1"
    >
      <div className="flex items-center justify-center w-16 h-16 rounded-lg bg-slate-700 group-hover:bg-sky-500 transition-colors duration-300 mb-4 mx-auto">
        {icon}
      </div>
      <h2 className="text-xl font-bold text-white mb-2">{title}</h2>
      <p className="text-slate-400">{description}</p>
    </div>
  );
};

export default ToolCard;
