import React, { useState } from 'react';

const experienceData = {
  wellness_retreat: {
    name_en: 'Wellness Retreat',
    name_pt: 'Retiro de Bem-estar',
    description_en: 'Multi-day wellness programs combining fitness, nutrition, and mindfulness',
    icon: 'wellness_retreat.svg'
  },
  romantic_getaway: {
    name_en: 'Romantic Getaway',
    name_pt: 'Fuga Romântica',
    description_en: 'Intimate getaways designed for couples with romantic ambiance',
    icon: 'romantic_getaway.svg'
  },
  hiking: {
    name_en: 'Hiking',
    name_pt: 'Caminhada',
    description_en: 'Guided hiking trails through natural landscapes',
    icon: 'hiking.svg'
  }
};

const ExperienceCard = ({ experience, verified, verificationLevel }) => {
  const data = experienceData[experience];
  
  return (
    <div style={{ border: '1px solid #ddd', padding: '16px', marginBottom: '12px', borderRadius: '4px' }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
        <img src={`/icons/${data.icon}`} alt={data.name_en} style={{ width: 32, height: 32, marginRight: 8 }} />
        <h3 style={{ margin: 0 }}>{data.name_en}</h3>
      </div>
      <p style={{ margin: '8px 0', color: '#666' }}>{data.description_en}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{
          padding: '4px 8px',
          backgroundColor: verified ? '#e8f5e9' : '#fff3cd',
          color: verified ? '#2e7d32' : '#856404',
          borderRadius: '4px',
          fontSize: '12px',
          fontWeight: 'bold'
        }}>
          {verificationLevel.toUpperCase()}
        </span>
      </div>
    </div>
  );
};

const HotelExperiences = () => {
  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1>Hotel Experiences (OTEC)</h1>
      <ExperienceCard experience="wellness_retreat" verified={true} verificationLevel="verified" />
      <ExperienceCard experience="yoga_retreat" verified={false} verificationLevel="declared" />
      <ExperienceCard experience="romantic_getaway" verified={true} verificationLevel="certified" />
      <ExperienceCard experience="hiking" verified={false} verificationLevel="declared" />
    </div>
  );
};

export default HotelExperiences;
