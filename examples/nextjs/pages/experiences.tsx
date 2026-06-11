import React from 'react';

interface OTECExperience {
  experience: string;
  verified: boolean;
  verification_level: 'declared' | 'verified' | 'certified';
  verified_by?: string;
}

interface Hotel {
  name: string;
  experiences: OTECExperience[];
}

const hotels: Hotel[] = [
  {
    name: 'Serenity Wellness Resort',
    experiences: [
      { experience: 'wellness_retreat', verified: true, verification_level: 'verified', verified_by: 'Aeriva' },
      { experience: 'yoga_retreat', verified: false, verification_level: 'declared' }
    ]
  },
  {
    name: 'Adventure Lodge',
    experiences: [
      { experience: 'hiking', verified: true, verification_level: 'verified', verified_by: 'Travel Cert Int.' },
      { experience: 'water_sports', verified: false, verification_level: 'declared' }
    ]
  }
];

const getVerificationColor = (level: string) => {
  switch (level) {
    case 'certified': return '#1976d2';
    case 'verified': return '#388e3c';
    case 'declared': return '#f57c00';
    default: return '#999';
  }
};

const ExperiencesPage: React.FC = () => {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 20px' }}>
      <h1>Hotels & Their Experiences (OTEC)</h1>
      {hotels.map((hotel) => (
        <div key={hotel.name} style={{ marginBottom: '40px' }}>
          <h2>{hotel.name}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
            {hotel.experiences.map((exp) => (
              <div key={exp.experience} style={{
                padding: '16px',
                border: `2px solid ${getVerificationColor(exp.verification_level)}`,
                borderRadius: '8px',
                backgroundColor: '#f9f9f9'
              }}>
                <p style={{ fontWeight: 'bold', margin: '0 0 8px 0' }}>{exp.experience}</p>
                <p style={{ margin: '4px 0', fontSize: '12px', color: '#666' }}>
                  Level: <strong>{exp.verification_level.toUpperCase()}</strong>
                </p>
                {exp.verified_by && (
                  <p style={{ margin: '4px 0', fontSize: '12px', color: '#666' }}>Verified by: {exp.verified_by}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExperiencesPage;
