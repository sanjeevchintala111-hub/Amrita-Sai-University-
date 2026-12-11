import React from 'react';

function IconSvg({ size = 16, className = '', children, ...rest }) {
  const px = Math.max(15, Number(size) || 16);
  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 inline-block ${className}`}
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export function Building2({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <rect x="6" y="3" width="12" height="18" rx="1.5" fill="#E2E8F0" stroke="#475569" strokeWidth="1.4" />
      <rect x="2.5" y="10" width="4" height="11" rx="1" fill="#CBD5E1" stroke="#475569" strokeWidth="1.3" />
      <rect x="17.5" y="8" width="4" height="13" rx="1" fill="#CBD5E1" stroke="#475569" strokeWidth="1.3" />
      <rect x="8.5" y="6" width="3" height="2.2" rx="0.4" fill="#38BDF8" />
      <rect x="12.5" y="6" width="3" height="2.2" rx="0.4" fill="#38BDF8" />
      <rect x="8.5" y="10" width="3" height="2.2" rx="0.4" fill="#38BDF8" />
      <rect x="12.5" y="10" width="3" height="2.2" rx="0.4" fill="#38BDF8" />
      <rect x="8.5" y="14" width="3" height="2.2" rx="0.4" fill="#38BDF8" />
      <rect x="12.5" y="14" width="3" height="2.2" rx="0.4" fill="#38BDF8" />
      <rect x="10.5" y="17.5" width="3" height="3.5" fill="#B45309" />
    </IconSvg>
  );
}

export function Award({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M8.5 14L7 22L12 19.5L17 22L15.5 14" fill="#DC2626" stroke="#991B1B" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="12" cy="9" r="6.2" fill="#FACC15" stroke="#B45309" strokeWidth="1.4" />
      <circle cx="12" cy="9" r="3.4" fill="#FEF08A" />
      <path d="M12 6.4L12.8 8.1L14.6 8.3L13.3 9.6L13.6 11.4L12 10.5L10.4 11.4L10.7 9.6L9.4 8.3L11.2 8.1L12 6.4Z" fill="#B45309" />
    </IconSvg>
  );
}

export function Compass({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <circle cx="12" cy="12" r="9.5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="7" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1" />
      <polygon points="15.5,8.5 13.5,13.5 10.5,10.5" fill="#EF4444" />
      <polygon points="8.5,15.5 10.5,10.5 13.5,13.5" fill="#2563EB" />
      <circle cx="12" cy="12" r="1.2" fill="#1E293B" />
    </IconSvg>
  );
}

export function Eye({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M2 12C4.5 7 8 5 12 5C16 5 19.5 7 22 12C19.5 17 16 19 12 19C8 19 4.5 17 2 12Z" fill="#EFF6FF" stroke="#1E40AF" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="3.8" fill="#0284C7" />
      <circle cx="12" cy="12" r="1.7" fill="#0F172A" />
      <circle cx="13.2" cy="10.8" r="0.8" fill="#FFFFFF" />
    </IconSvg>
  );
}

export function Target({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <circle cx="12" cy="12" r="9.5" fill="#EF4444" />
      <circle cx="12" cy="12" r="6.5" fill="#FFFFFF" />
      <circle cx="12" cy="12" r="3.8" fill="#EF4444" />
      <circle cx="12" cy="12" r="1.5" fill="#FACC15" />
    </IconSvg>
  );
}

export function ShieldCheck({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M12 2.5L4.5 5.5V11.5C4.5 16.5 7.7 20.5 12 22C16.3 20.5 19.5 16.5 19.5 11.5V5.5L12 2.5Z" fill="#10B981" stroke="#047857" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M8.8 12.2L11 14.4L15.4 9.8" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </IconSvg>
  );
}

export function GraduationCap({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M6.5 11.5V16.2C6.5 18 9 19.5 12 19.5C15 19.5 17.5 18 17.5 16.2V11.5" fill="#1E3A8A" stroke="#1E293B" strokeWidth="1.2" />
      <polygon points="12,4 2,9.2 12,14.2 22,9.2" fill="#2563EB" stroke="#1E3A8A" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M20 10.2V16" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="20" cy="16.5" r="1.3" fill="#F59E0B" />
    </IconSvg>
  );
}

export function BookOpen({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M2.5 5.5C5.5 4.5 9.5 5 12 7V20C9.5 18.5 5.5 18 2.5 19V5.5Z" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M21.5 5.5C18.5 4.5 14.5 5 12 7V20C14.5 18.5 18.5 18 21.5 19V5.5Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.4" strokeLinejoin="round" />
      <line x1="5.5" y1="9" x2="9.5" y2="9.6" stroke="#2563EB" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="5.5" y1="12.5" x2="9.5" y2="13" stroke="#2563EB" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="14.5" y1="9.6" x2="18.5" y2="9" stroke="#D97706" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="14.5" y1="13" x2="18.5" y2="12.5" stroke="#D97706" strokeWidth="1.2" strokeLinecap="round" />
    </IconSvg>
  );
}

export function Cpu({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M9 2V5M15 2V5M9 19V22M15 19V22M2 9H5M2 15H5M19 9H22M19 15H22" stroke="#D97706" strokeWidth="1.7" strokeLinecap="round" />
      <rect x="5" y="5" width="14" height="14" rx="2.2" fill="#0F766E" stroke="#115E59" strokeWidth="1.4" />
      <rect x="8.5" y="8.5" width="7" height="7" rx="1" fill="#FACC15" />
    </IconSvg>
  );
}

export function Layers({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <polygon points="12,3 3,7.5 12,12 21,7.5" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1.2" strokeLinejoin="round" />
      <polyline points="3,12 12,16.5 21,12" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="3,16.5 12,21 21,16.5" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </IconSvg>
  );
}

export function Sparkles({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M11 2L12.8 7.2L18 9L12.8 10.8L11 16L9.2 10.8L4 9L9.2 7.2L11 2Z" fill="#F59E0B" stroke="#D97706" strokeWidth="1" strokeLinejoin="round" />
      <path d="M18.5 14L19.4 16.6L22 17.5L19.4 18.4L18.5 21L17.6 18.4L15 17.5L17.6 16.6L18.5 14Z" fill="#3B82F6" />
      <circle cx="5.5" cy="17.5" r="1.4" fill="#10B981" />
    </IconSvg>
  );
}

export function Users({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <circle cx="9" cy="7.5" r="3.2" fill="#FBBF24" stroke="#B45309" strokeWidth="1.2" />
      <path d="M3.2 19.5C3.2 16 5.8 13.8 9 13.8C12.2 13.8 14.8 16 14.8 19.5" fill="#2563EB" stroke="#1E40AF" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="16.5" cy="8.5" r="2.6" fill="#FDE68A" stroke="#B45309" strokeWidth="1.1" />
      <path d="M14.5 19.5C15 16.8 16.8 15 19 15C20.5 15 21.5 16.5 21.5 19.5" fill="#10B981" stroke="#047857" strokeWidth="1.1" strokeLinecap="round" />
    </IconSvg>
  );
}

export function Calendar({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <rect x="3" y="4.5" width="18" height="16.5" rx="2.2" fill="#FFFFFF" stroke="#475569" strokeWidth="1.4" />
      <path d="M3 7C3 5.6 4.1 4.5 5.5 4.5H18.5C19.9 4.5 21 5.6 21 7V9.5H3V7Z" fill="#EF4444" />
      <path d="M8 2.5V6M16 2.5V6" stroke="#334155" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="6.5" y="12" width="3" height="2.5" rx="0.5" fill="#3B82F6" />
      <rect x="10.8" y="12" width="3" height="2.5" rx="0.5" fill="#CBD5E1" />
      <rect x="15" y="12" width="2.5" height="2.5" rx="0.5" fill="#CBD5E1" />
      <rect x="6.5" y="16" width="3" height="2.5" rx="0.5" fill="#CBD5E1" />
      <rect x="10.8" y="16" width="3" height="2.5" rx="0.5" fill="#10B981" />
    </IconSvg>
  );
}

export function FileCheck2({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M5 3.5H14.5L19 8V20.5H5V3.5Z" fill="#F8FAFC" stroke="#475569" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M14 3.5V8.5H19" fill="#CBD5E1" stroke="#475569" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="15.5" cy="16.5" r="4.2" fill="#10B981" />
      <path d="M13.6 16.5L15 17.9L17.6 15.1" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </IconSvg>
  );
}

export function HelpCircle({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <circle cx="12" cy="12" r="9.5" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1.4" />
      <path d="M9.5 9.2C9.5 7.8 10.6 7 12 7C13.4 7 14.5 7.9 14.5 9.1C14.5 10.4 13.2 10.9 12.4 11.6C12 12 12 12.6 12 13.3" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="12" cy="16.4" r="1.1" fill="#FFFFFF" />
    </IconSvg>
  );
}

export function Home({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M4.5 10.5V20.5H19.5V10.5L12 4.5L4.5 10.5Z" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M2.5 11.2L12 3.2L21.5 11.2" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="10" y="14" width="4" height="6.5" rx="0.5" fill="#B45309" />
    </IconSvg>
  );
}

export function Laptop({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <rect x="4" y="4.5" width="16" height="11" rx="1.4" fill="#0EA5E9" stroke="#334155" strokeWidth="1.5" />
      <path d="M2 18.5H22L20.5 16.2H3.5L2 18.5Z" fill="#94A3B8" stroke="#334155" strokeWidth="1.2" strokeLinejoin="round" />
      <line x1="7" y1="8.5" x2="13" y2="8.5" stroke="#E0F2FE" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="7" y1="11.5" x2="16.5" y2="11.5" stroke="#BAE6FD" strokeWidth="1.4" strokeLinecap="round" />
    </IconSvg>
  );
}

export function Tablet({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <rect x="5" y="2.5" width="14" height="19" rx="2" fill="#1E293B" />
      <rect x="6.8" y="4.5" width="10.4" height="14" rx="0.8" fill="#38BDF8" />
      <circle cx="12" cy="19.8" r="0.9" fill="#CBD5E1" />
    </IconSvg>
  );
}

export function Send({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <polygon points="21,3 3,10.5 10.5,13.5 13.5,21" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1.3" strokeLinejoin="round" />
      <line x1="21" y1="3" x2="10.5" y2="13.5" stroke="#BAE6FD" strokeWidth="1.4" />
    </IconSvg>
  );
}

export function Bus({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <rect x="3.5" y="4" width="17" height="14" rx="2.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1.4" />
      <rect x="5.5" y="6.2" width="13" height="5.5" rx="1" fill="#BAE6FD" />
      <circle cx="7.2" cy="14.8" r="1.2" fill="#FEF08A" />
      <circle cx="16.8" cy="14.8" r="1.2" fill="#FEF08A" />
      <rect x="5.5" y="18" width="2.5" height="2.2" rx="0.5" fill="#1E293B" />
      <rect x="16" y="18" width="2.5" height="2.2" rx="0.5" fill="#1E293B" />
    </IconSvg>
  );
}

export function Wifi({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M2.8 8.8C7.8 4.2 16.2 4.2 21.2 8.8" stroke="#0284C7" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M6 12.3C9.4 9.2 14.6 9.2 18 12.3" stroke="#0EA5E9" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M9.2 15.6C10.8 14.2 13.2 14.2 14.8 15.6" stroke="#38BDF8" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="12" cy="19" r="1.6" fill="#0369A1" />
    </IconSvg>
  );
}

export function Coffee({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M4.5 9.5H16.5V15.5C16.5 18 14.4 20 11.8 20H9.2C6.6 20 4.5 18 4.5 15.5V9.5Z" fill="#92400E" stroke="#78350F" strokeWidth="1.3" />
      <path d="M16.5 10.5H18.5C19.8 10.5 20.5 11.5 20.5 12.8C20.5 14.1 19.8 15 18.5 15H16.5" stroke="#78350F" strokeWidth="1.6" />
      <path d="M8 4.5C8 5.8 9 6.2 9 7.2M12 4C12 5.4 13 5.8 13 7" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
    </IconSvg>
  );
}

export function UtensilsCrossed({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M5 4L8 10M8 4L10 9.5M4 6.5L7.5 10.5L19.5 20" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19 4C16.5 6.5 14 10 14 10L4.5 20" stroke="#475569" strokeWidth="1.9" strokeLinecap="round" />
    </IconSvg>
  );
}

export function Dumbbell({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <line x1="5" y1="12" x2="19" y2="12" stroke="#475569" strokeWidth="2.4" />
      <rect x="2.5" y="8" width="3" height="8" rx="1" fill="#EF4444" stroke="#991B1B" strokeWidth="1.1" />
      <rect x="5.5" y="6.5" width="2.8" height="11" rx="1" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1.1" />
      <rect x="15.7" y="6.5" width="2.8" height="11" rx="1" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1.1" />
      <rect x="18.5" y="8" width="3" height="8" rx="1" fill="#EF4444" stroke="#991B1B" strokeWidth="1.1" />
    </IconSvg>
  );
}

export function Briefcase({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M9 6.5V4.8C9 4.1 9.6 3.5 10.3 3.5H13.7C14.4 3.5 15 4.1 15 4.8V6.5" stroke="#78350F" strokeWidth="1.6" />
      <rect x="3" y="6.5" width="18" height="13.5" rx="2.2" fill="#B45309" stroke="#78350F" strokeWidth="1.4" />
      <path d="M3 11.5H21" stroke="#FDE68A" strokeWidth="1.4" />
      <rect x="10.5" y="10.5" width="3" height="2.8" rx="0.6" fill="#FACC15" />
    </IconSvg>
  );
}

export function Code2({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <rect x="2.5" y="4" width="19" height="16" rx="2.5" fill="#1E293B" />
      <path d="M8.5 9L5.5 12L8.5 15" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.5 9L18.5 12L15.5 15" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="13.2" y1="8.2" x2="10.8" y2="15.8" stroke="#FBBF24" strokeWidth="1.8" strokeLinecap="round" />
    </IconSvg>
  );
}

export function Handshake({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M3 10.5L7.5 6L12 9.5L16.5 6L21 10.5L16 17.5L12 19L8 17.5L3 10.5Z" fill="#FDE68A" stroke="#B45309" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M8.5 12.5L11.5 15.5M12.5 11.5L15 14" stroke="#0F766E" strokeWidth="1.6" strokeLinecap="round" />
    </IconSvg>
  );
}

export function MessageSquare({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M4 4.5H20C21.1 4.5 22 5.4 22 6.5V15.5C22 16.6 21.1 17.5 20 17.5H9L4 21V6.5C4 5.4 4.9 4.5 6 4.5Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="1.3" strokeLinejoin="round" />
      <line x1="8" y1="9.5" x2="17" y2="9.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="8" y1="13" x2="14" y2="13" stroke="#E0F2FE" strokeWidth="1.6" strokeLinecap="round" />
    </IconSvg>
  );
}

export function FlaskConical({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M9.5 3.5H14.5M10 3.5V9L5 18C4.4 19.1 5.2 20.5 6.5 20.5H17.5C18.8 20.5 19.6 19.1 19 18L14 9V3.5" fill="#ECFEFF" stroke="#0F766E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.8 15.5H17.2L18.4 17.8C18.8 18.6 18.2 19.5 17.3 19.5H6.7C5.8 19.5 5.2 18.6 5.6 17.8L6.8 15.5Z" fill="#06B6D4" />
      <circle cx="11" cy="17.3" r="0.9" fill="#FFFFFF" />
      <circle cx="13.8" cy="16.7" r="0.7" fill="#FFFFFF" />
    </IconSvg>
  );
}

export function Lightbulb({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M12 3C8.4 3 5.8 5.7 5.8 9C5.8 11.4 7.1 13.4 8.8 14.5V16.8H15.2V14.5C16.9 13.4 18.2 11.4 18.2 9C18.2 5.7 15.6 3 12 3Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.4" strokeLinejoin="round" />
      <rect x="9.2" y="17.2" width="5.6" height="3.2" rx="1" fill="#94A3B8" stroke="#475569" strokeWidth="1.2" />
      <path d="M10.2 9.5L12 11.5L13.8 9.5" stroke="#B45309" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </IconSvg>
  );
}

export function Network({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M12 8.5V12M12 12L6.5 16M12 12L17.5 16" stroke="#64748B" strokeWidth="1.7" />
      <circle cx="12" cy="5.5" r="2.8" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1.2" />
      <circle cx="5.5" cy="17.5" r="2.6" fill="#10B981" stroke="#047857" strokeWidth="1.2" />
      <circle cx="18.5" cy="17.5" r="2.6" fill="#F59E0B" stroke="#B45309" strokeWidth="1.2" />
    </IconSvg>
  );
}

export function ScrollText({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M6 4.5H17.5C18.9 4.5 20 5.6 20 7V17.5C20 18.9 18.9 20 17.5 20H7.5C5.8 20 4.5 18.7 4.5 17V6C4.5 5.2 5.2 4.5 6 4.5Z" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.4" />
      <line x1="8" y1="9" x2="16.5" y2="9" stroke="#92400E" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="8" y1="12.5" x2="16.5" y2="12.5" stroke="#92400E" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="8" y1="16" x2="13.5" y2="16" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
    </IconSvg>
  );
}

export function MapPin({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M12 2.5C7.9 2.5 4.8 5.6 4.8 9.6C4.8 14.8 12 21.5 12 21.5C12 21.5 19.2 14.8 19.2 9.6C19.2 5.6 16.1 2.5 12 2.5Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.3" strokeLinejoin="round" />
      <circle cx="12" cy="9.5" r="2.8" fill="#FFFFFF" />
    </IconSvg>
  );
}

export function Phone({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <path d="M6.6 3.5H9.5L11 7.8L8.8 9.4C9.9 11.7 12.3 14.1 14.6 15.2L16.2 13L20.5 14.5V17.4C20.5 19 19.2 20.3 17.6 20.3C10.1 19.8 4.2 13.9 3.7 6.4C3.7 4.8 5 3.5 6.6 3.5Z" fill="#10B981" stroke="#047857" strokeWidth="1.4" strokeLinejoin="round" />
    </IconSvg>
  );
}

export function Mail({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <rect x="2.5" y="5" width="19" height="14" rx="2" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
      <path d="M3.2 6L12 12.8L20.8 6" stroke="#EA580C" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </IconSvg>
  );
}

export function CheckCircle2({ size = 16, className }) {
  return (
    <IconSvg size={size} className={className}>
      <circle cx="12" cy="12" r="9.5" fill="#10B981" stroke="#047857" strokeWidth="1.3" />
      <path d="M8 12.2L10.8 15L16.2 9.4" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </IconSvg>
  );
}
