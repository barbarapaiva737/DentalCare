import React, { useState } from 'react';
import { dentists } from '../data/dentists';
import { Star } from 'lucide-react';

const DentistsTeam = () => {
  const [activeDentist, setActiveDentist] = useState(dentists[0]);
  
  const otherDentists = dentists.filter(d => d.id !== activeDentist.id);

  return (
    <section id="team" className="section team-section">
      <div className="container">
        <div className="team-interactive-wrapper">
          
          {/* Main Large Portrait (Left) */}
          <div className="team-main-image-wrapper">
            <img src={activeDentist.image} alt={activeDentist.name} className="team-main-image" />
          </div>

          {/* Info & Thumbnails (Right) */}
          <div className="team-info-container">
            
            <div className="team-rating">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={16} 
                  fill={i < Math.floor(activeDentist.rating) ? "var(--accent)" : "none"} 
                  color="var(--accent)" 
                />
              ))}
            </div>
            
            <div className="dentist-bio">
              <p>{activeDentist.bio}</p>
            </div>
            
            <div className="team-divider"></div>
            
            <div className="dentist-identity">
              <h3 className="dentist-name">{activeDentist.name}</h3>
              <p className="dentist-role">{activeDentist.role}</p>
            </div>
            
            {/* Other Dentists Thumbnails */}
            <div className="thumbnail-row">
              {otherDentists.map((dentist) => (
                <button 
                  key={dentist.id} 
                  className="thumbnail-btn"
                  onClick={() => setActiveDentist(dentist)}
                >
                  <img src={dentist.image} alt={dentist.name} />
                </button>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default DentistsTeam;
