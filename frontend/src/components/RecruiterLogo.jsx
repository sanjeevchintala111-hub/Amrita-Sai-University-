import { useState } from 'react';

const RECRUITER_LOGO_SOURCES = {
  Infosys: {
    primary: 'https://commons.wikimedia.org/wiki/Special:FilePath/Infosys_logo.svg',
    domain: 'infosys.com',
    wide: true,
    color: '#007CC3',
    mark: 'INFY',
  },
  'Meltronics Systemtech': {
    primary: 'https://www.google.com/s2/favicons?domain=meltronicsgroup.com&sz=128',
    domain: 'meltronicsgroup.com',
    color: '#000000',
    mark: 'MS',
  },
  'Hexaware Technologies': {
    primary: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hexaware_Logo.svg',
    domain: 'hexaware.com',
    wide: true,
    color: '#df6500',
    mark: 'HX',
  },
  'VuNet Systems': {
    primary: 'https://www.google.com/s2/favicons?domain=vunetsystems.com&sz=128',
    domain: 'vunetsystems.com',
    color: '#cc0000',
    mark: 'VN',
  },
  Tessolve: {
    primary: 'https://www.google.com/s2/favicons?domain=tessolve.com&sz=128',
    domain: 'tessolve.com',
    color: '#000000',
    mark: 'TS',
  },
  Servion: {
    primary: 'https://www.google.com/s2/favicons?domain=servion.com&sz=128',
    domain: 'servion.com',
    color: '#df6500',
    mark: 'SV',
  },
  'Innogeecks Technologies': {
    primary: 'https://www.google.com/s2/favicons?domain=innogeecks.com&sz=128',
    domain: 'innogeecks.com',
    color: '#cc0000',
    mark: 'IG',
  },
  'Renault Nissan': {
    primary: 'https://commons.wikimedia.org/wiki/Special:FilePath/Renault-Nissan-Mitsubishi_Alliance_logo.svg',
    domain: 'nissan-global.com',
    wide: true,
    color: '#000000',
    mark: 'RN',
  },
  Genpact: {
    primary: 'https://commons.wikimedia.org/wiki/Special:FilePath/Genpact_logo.svg',
    domain: 'genpact.com',
    wide: true,
    color: '#cc0000',
    mark: 'GP',
  },
  'SL Lumax': {
    primary: 'https://www.google.com/s2/favicons?domain=slworld.com&sz=128',
    domain: 'slworld.com',
    color: '#df6500',
    mark: 'SL',
  },
  Mphasis: {
    primary: 'https://www.google.com/s2/favicons?domain=mphasis.com&sz=128',
    domain: 'mphasis.com',
    color: '#000000',
    mark: 'MP',
  },
  Unifo: {
    primary: 'https://www.google.com/s2/favicons?domain=unifo.in&sz=128',
    domain: 'unifo.in',
    color: '#cc0000',
    mark: 'UF',
  },
  'JMAN Group': {
    primary: 'https://www.google.com/s2/favicons?domain=jmangroup.com&sz=128',
    domain: 'jmangroup.com',
    color: '#000000',
    mark: 'JM',
  },
  TalentPro: {
    primary: 'https://www.google.com/s2/favicons?domain=talentproindia.com&sz=128',
    domain: 'talentproindia.com',
    color: '#df6500',
    mark: 'TP',
  },
  Collabera: {
    primary: 'https://www.google.com/s2/favicons?domain=collabera.com&sz=128',
    domain: 'collabera.com',
    color: '#cc0000',
    mark: 'CB',
  },
  DeltaX: {
    primary: 'https://www.google.com/s2/favicons?domain=deltax.com&sz=128',
    domain: 'deltax.com',
    color: '#000000',
    mark: 'ΔX',
  },
  'Efftronics Systems': {
    primary: 'https://www.google.com/s2/favicons?domain=efftronics.com&sz=128',
    domain: 'efftronics.com',
    color: '#df6500',
    mark: 'EF',
  },
  Forte: {
    primary: 'https://www.google.com/s2/favicons?domain=forte.net&sz=128',
    domain: 'forte.net',
    color: '#cc0000',
    mark: 'FT',
  },
  'Glenwood Systems': {
    primary: 'https://www.google.com/s2/favicons?domain=glenwoodsystems.com&sz=128',
    domain: 'glenwoodsystems.com',
    color: '#000000',
    mark: 'GW',
  },
  'Isuzu Motors': {
    primary: 'https://commons.wikimedia.org/wiki/Special:FilePath/Isuzu.svg',
    domain: 'isuzu.co.jp',
    wide: true,
    color: '#cc0000',
    mark: 'ISZ',
  },
  MRF: {
    primary: 'https://commons.wikimedia.org/wiki/Special:FilePath/Madras_Rubber_Factory_Logo.svg',
    domain: 'mrftyres.com',
    wide: true,
    color: '#cc0000',
    mark: 'MRF',
  },
  'Re Sustainability': {
    primary: 'https://www.google.com/s2/favicons?domain=resustainability.com&sz=128',
    domain: 'resustainability.com',
    color: '#df6500',
    mark: 'RE',
  },
  'Zentree Labs': {
    primary: 'https://www.google.com/s2/favicons?domain=zentreelabs.com&sz=128',
    domain: 'zentreelabs.com',
    color: '#000000',
    mark: 'ZL',
  },
  'Rinex Technologies': {
    primary: 'https://www.google.com/s2/favicons?domain=rinex.ai&sz=128',
    domain: 'rinex.ai',
    color: '#df6500',
    mark: 'RX',
  },
};

export default function RecruiterLogo({ name }) {
  const info = RECRUITER_LOGO_SOURCES[name] || {
    primary: '',
    domain: '',
    color: '#cc0000',
    mark: name.slice(0, 2).toUpperCase(),
  };
  const [stage, setStage] = useState(0); // 0 = primary, 1 = google favicon fallback, 2 = svg mark fallback

  const src =
    stage === 0
      ? info.primary
      : stage === 1 && info.domain
        ? `https://www.google.com/s2/favicons?domain=${info.domain}&sz=128`
        : '';

  if (!src || stage >= 2) {
    return (
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="3"
          width="30"
          height="30"
          rx="4"
          fill={info.color}
          fillOpacity="0.1"
          stroke={info.color}
          strokeWidth="1.6"
        />
        <text
          x="18"
          y="21.5"
          textAnchor="middle"
          fill={info.color}
          fontSize={info.mark.length > 2 ? '8.5' : '10.5'}
          fontWeight="800"
          fontFamily="Inter, sans-serif"
        >
          {info.mark}
        </text>
      </svg>
    );
  }

  const isWide = info.wide && stage === 0;

  return (
    <img
      src={src}
      alt={`${name} logo`}
      width={isWide ? 92 : 36}
      height={isWide ? 32 : 36}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => {
        if (stage === 0 && info.primary.includes('wikimedia.org') && info.domain) {
          setStage(1);
        } else {
          setStage(2);
        }
      }}
      className={`shrink-0 object-contain block ${
        isWide ? 'h-8 w-auto max-w-[92px]' : 'w-9 h-9'
      }`}
    />
  );
}
