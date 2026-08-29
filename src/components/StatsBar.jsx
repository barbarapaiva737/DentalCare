import React from 'react';
import { Users, Award, Briefcase, Globe } from 'lucide-react';

const StatsBar = () => {
  const stats = [
    { icon: Users, value: '15k+', label: 'Pacientes Satisfeitos' },
    { icon: Briefcase, value: '25k+', label: 'Procedimentos Realizados' },
    { icon: Award, value: '15+', label: 'Prêmios de Excelência' },
    { icon: Globe, value: '30+', label: 'Cidades Atendidas' },
  ];

  return (
    <div className="stats-bar-wrapper container">
      <div className="stats-bar">
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-block">
            <div className="stat-icon-wrapper">
              <stat.icon size={24} />
            </div>
            <div className="stat-info">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsBar;
