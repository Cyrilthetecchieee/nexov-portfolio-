'use client';

import React from 'react';

interface TechLogoIconProps {
  nameOrId: string;
  size?: number;
  className?: string;
}

function normalizeKey(input: string): string {
  return input.toLowerCase().replace(/[^a-z0-9]/g, '');
}

/**
 * Self-contained inline SVG technology marks.
 * Uses `currentColor` so parent containers can render cream/gold monochrome by default
 * and smoothly reveal brand hues on hover.
 */
export default function TechLogoIcon({ nameOrId, size = 24, className = '' }: TechLogoIconProps) {
  const key = normalizeKey(nameOrId);
  const svgProps = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    className,
    'aria-hidden': true as const,
  };

  switch (key) {
    case 'react':
    case 'reactnative':
      return (
        <svg {...svgProps}>
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="currentColor"
            strokeWidth="1.5"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="currentColor"
            strokeWidth="1.5"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case 'nextjs':
      return (
        <svg {...svgProps}>
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8.5 16V8L16.8 18.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8V13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'vue':
      return (
        <svg {...svgProps}>
          <path d="M2.5 4.5H7.2L12 12.8L16.8 4.5H21.5L12 20.5L2.5 4.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M7.2 4.5L12 12.8L16.8 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );

    case 'typescript':
      return (
        <svg {...svgProps}>
          <rect x="3" y="3" width="18" height="18" rx="3.2" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7.2 11.2H12.2M9.7 11.2V17" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path
            d="M17.2 12.1C16.8 11.5 16 11.2 15.1 11.2C14 11.2 13.3 11.8 13.3 12.6C13.3 14.3 17.3 13.7 17.3 15.6C17.3 16.5 16.4 17.1 15.2 17.1C14.1 17.1 13.4 16.6 13 16"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg {...svgProps}>
          <rect x="3" y="3" width="18" height="18" rx="3.2" stroke="currentColor" strokeWidth="1.7" />
          <path d="M11 11V15.5C11 16.6 10.2 17.2 9.1 17.2C8.3 17.2 7.8 16.9 7.4 16.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path
            d="M17.3 12C16.9 11.4 16.1 11.1 15.2 11.1C14.1 11.1 13.4 11.7 13.4 12.5C13.4 14.2 17.4 13.6 17.4 15.5C17.4 16.5 16.5 17.1 15.3 17.1C14.2 17.1 13.4 16.6 13 15.9"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'tailwind':
    case 'tailwindcss':
      return (
        <svg {...svgProps}>
          <path
            d="M7.5 10.2C8.3 7 10.3 5.5 13.3 5.5C16.5 5.5 17.4 7.8 19.2 8.3C20.2 8.6 21.1 8.2 21.8 7.4C21 10.6 19 12.1 16 12.1C12.8 12.1 11.9 9.8 10.1 9.3C9.1 9 8.2 9.4 7.5 10.2ZM2.2 16.5C3 13.3 5 11.8 8 11.8C11.2 11.8 12.1 14.1 13.9 14.6C14.9 14.9 15.8 14.5 16.5 13.7C15.7 16.9 13.7 18.4 10.7 18.4C7.5 18.4 6.6 16.1 4.8 15.6C3.8 15.3 2.9 15.7 2.2 16.5Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'html5css3':
      return (
        <svg {...svgProps}>
          <path d="M4.5 3.5H19.5L18.1 18.5L12 20.5L5.9 18.5L4.5 3.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8.2 8H15.8L15.4 11.5H9.2L9.5 14.8L12 15.6L14.5 14.8L14.7 13.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'nodejs':
      return (
        <svg {...svgProps}>
          <path d="M12 2.5L20 7.1V16.4L12 21L4 16.4V7.1L12 2.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M9.5 14.5V9.5L14.5 14.5V9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'express':
      return (
        <svg {...svgProps}>
          <path d="M4 8.5H11M4 12H9.5M4 15.5H11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M13.5 8.5L20 15.5M20 8.5L13.5 15.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'python':
      return (
        <svg {...svgProps}>
          <path
            d="M11.8 3.5C8.9 3.5 9.1 4.8 9.1 4.8V6.8H14.6V7.5H7.2C7.2 7.5 4.2 7.2 4.2 11.6C4.2 16 6.8 15.8 6.8 15.8H8.4V13.7C8.4 13.7 8.3 11.1 10.9 11.1H14.8C14.8 11.1 17 11.1 17 8.9V5.4C17 5.4 17.3 3.5 11.8 3.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12.2 20.5C15.1 20.5 14.9 19.2 14.9 19.2V17.2H9.4V16.5H16.8C16.8 16.5 19.8 16.8 19.8 12.4C19.8 8 17.2 8.2 17.2 8.2H15.6V10.3C15.6 10.3 15.7 12.9 13.1 12.9H9.2C9.2 12.9 7 12.9 7 15.1V18.6C7 18.6 6.7 20.5 12.2 20.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="10.8" cy="5.2" r="0.8" fill="currentColor" />
          <circle cx="13.2" cy="18.8" r="0.8" fill="currentColor" />
        </svg>
      );

    case 'django':
      return (
        <svg {...svgProps}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M10.5 7V15.2C10.5 16.1 9.8 16.7 8.7 16.7C7.6 16.7 7 15.9 7 14.7C7 13.4 7.8 12.6 9 12.6H10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14.5 11.2V16.4C14.5 17.5 14 18.2 13.1 18.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="14.5" cy="8.4" r="0.9" fill="currentColor" />
        </svg>
      );

    case 'laravel':
      return (
        <svg {...svgProps}>
          <path d="M4 5.5L8.2 3.2L12.5 5.5V10.2L16.5 8L20.5 10.2V15L12.5 19.6L4 14.8V5.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M4 5.5L8.2 7.8L12.5 5.5M8.2 7.8V17.2M12.5 10.2V19.6M16.5 8L20.5 10.2" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );

    case 'postgresql':
      return (
        <svg {...svgProps}>
          <path d="M7 10.5C7 6.8 9.2 4.5 12 4.5C14.8 4.5 17 6.8 17 10.5C17 13.8 15.5 16 14 16.6V19.5C14 20.1 13.4 20.5 12.8 20.5C12.2 20.5 11.8 20 11.8 19.2V16.8C10.5 16.8 7 15 7 10.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M7.2 9.5C5.2 9.5 4 11 4.3 13C4.6 14.5 5.8 15.2 7.4 14.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16.8 9.5C18.8 9.5 20 11 19.7 13C19.4 14.5 18.2 15.2 16.6 14.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="10.4" cy="9.5" r="0.8" fill="currentColor" />
          <circle cx="13.6" cy="9.5" r="0.8" fill="currentColor" />
        </svg>
      );

    case 'mongodb':
      return (
        <svg {...svgProps}>
          <path d="M12 3C12 3 17.5 7.8 17.5 13C17.5 16.8 14.9 19.4 12 20.8C9.1 19.4 6.5 16.8 6.5 13C6.5 7.8 12 3 12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 6.5V21.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'mysql':
      return (
        <svg {...svgProps}>
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.5 6.5V12C4.5 13.7 7.9 15 12 15C16.1 15 19.5 13.7 19.5 12V6.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.5 12V17.5C4.5 19.2 7.9 20.5 12 20.5C16.1 20.5 19.5 19.2 19.5 17.5V12" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );

    case 'firebase':
      return (
        <svg {...svgProps}>
          <path d="M5.5 17.5L8.4 4.2L12 11L15.6 6.8L18.5 17.5L12 21L5.5 17.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M5.5 17.5L15.6 6.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'flutter':
      return (
        <svg {...svgProps}>
          <path d="M13.5 3L5 11.5L7.6 14.1L18.7 3H13.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M13.5 11.5L9.2 15.8L13.5 20.1H18.7L14.4 15.8L18.7 11.5H13.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );

    case 'swift':
      return (
        <svg {...svgProps}>
          <path
            d="M19.5 15.2C20.5 12.2 19.2 7.8 15.6 4.8C17.2 7.6 16.8 10.6 15.4 12.3C12.8 10.2 9.4 7.6 6.6 5.2C8.3 8.1 10.4 10.8 12.2 12.5C9.4 11.1 6.7 9.1 4.6 7C6.8 10.4 9.8 13.1 12.6 14.5C10.1 15.7 7.1 15.6 4.2 14.2C6.8 17.5 11.8 19.2 16 17.6C17.4 18.2 18.8 19.2 19.8 20.4C20.2 18.4 19.9 16.6 19.5 15.2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'kotlin':
      return (
        <svg {...svgProps}>
          <path d="M4.5 4.5H19.5L12 12L19.5 19.5H4.5V4.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M4.5 19.5L12 12L4.5 12" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );

    case 'aws':
      return (
        <svg {...svgProps}>
          <path d="M6.5 13.5H17.2C19.2 13.5 20.5 12.2 20.5 10.4C20.5 8.8 19.3 7.5 17.7 7.4C17.1 5.1 15 3.5 12.5 3.5C9.7 3.5 7.4 5.5 7.1 8.2C5.1 8.5 3.5 10.1 3.5 12C3.5 12.9 4.5 13.5 6.5 13.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M5.5 17C8.8 19.3 15.2 19.3 18.5 17M17 15.8L18.9 16.9L18 18.9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'docker':
      return (
        <svg {...svgProps}>
          <path d="M3.5 12.5H19.2C19.2 16.5 16.2 19 11.4 19C6.8 19 3.5 16.4 3.5 12.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <rect x="6" y="9" width="2.5" height="2.2" stroke="currentColor" strokeWidth="1.3" />
          <rect x="9.5" y="9" width="2.5" height="2.2" stroke="currentColor" strokeWidth="1.3" />
          <rect x="13" y="9" width="2.5" height="2.2" stroke="currentColor" strokeWidth="1.3" />
          <rect x="9.5" y="5.8" width="2.5" height="2.2" stroke="currentColor" strokeWidth="1.3" />
          <path d="M19.2 11.8C20.2 10.8 21 9.5 20.8 8.3C19.6 8.3 18.6 9 18.2 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'git':
      return (
        <svg {...svgProps}>
          <path d="M12 2.8L21.2 12L12 21.2L2.8 12L12 2.8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="12" cy="8.5" r="1.4" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="15.5" r="1.4" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="15.5" cy="12" r="1.4" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 9.9V14.1M12.9 9.5L14.6 11.1" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'figma':
      return (
        <svg {...svgProps}>
          <path d="M9.5 3.5H12V8.5H9.5C8.1 8.5 7 7.4 7 6C7 4.6 8.1 3.5 9.5 3.5Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 3.5H14.5C15.9 3.5 17 4.6 17 6C17 7.4 15.9 8.5 14.5 8.5H12V3.5Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9.5 8.5H12V13.5H9.5C8.1 13.5 7 12.4 7 11C7 9.6 8.1 8.5 9.5 8.5Z" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="14.5" cy="11" r="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9.5 13.5H12V16.5C12 17.9 10.9 19 9.5 19C8.1 19 7 17.9 7 16.5C7 15.1 8.1 13.5 9.5 13.5Z" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'adobexd':
      return (
        <svg {...svgProps}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7 8.5L10.8 15.5M10.8 8.5L7 15.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M16.5 8V15.5M16.5 12.4C16.1 11.7 15.4 11.4 14.6 11.4C13.5 11.4 12.7 12.3 12.7 13.5C12.7 14.7 13.5 15.6 14.6 15.6C15.4 15.6 16.1 15.2 16.5 14.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg {...svgProps}>
          <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
        </svg>
      );
  }
}
