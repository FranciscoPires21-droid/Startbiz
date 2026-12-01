import React, { useState } from 'react';
import { DynamicIcon } from './DynamicIcon';
import { BrandStyle } from '../types';

interface BrandLogoRendererProps {
  logoUrl?: string;
  iconName?: string;
  brandName?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'custom';
  customSizePx?: number;
  className?: string;
  color?: string;
  style?: BrandStyle;
  variant?: 'default' | 'badge' | 'inverted' | 'foil' | 'screen-print' | 'subtle';
  showBackground?: boolean;
  backgroundColor?: string;
}

export const BrandLogoRenderer: React.FC<BrandLogoRendererProps> = ({
  logoUrl,
  iconName = 'Sparkles',
  brandName = 'StartBiz',
  size = 'md',
  customSizePx,
  className = '',
  color,
  style = 'Moderno',
  variant = 'default',
  showBackground = false,
  backgroundColor,
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  // Dynamic pixel dimensions based on size
  const sizeMap: Record<string, { box: string; px: number; iconClass: string }> = {
    xs: { box: 'w-5 h-5', px: 20, iconClass: 'w-3 h-3' },
    sm: { box: 'w-8 h-8', px: 32, iconClass: 'w-4 h-4' },
    md: { box: 'w-12 h-12', px: 48, iconClass: 'w-6 h-6' },
    lg: { box: 'w-16 h-16', px: 64, iconClass: 'w-8 h-8' },
    xl: { box: 'w-24 h-24', px: 96, iconClass: 'w-12 h-12' },
    '2xl': { box: 'w-32 h-32', px: 128, iconClass: 'w-16 h-16' },
    custom: {
      box: customSizePx ? `w-[${customSizePx}px] h-[${customSizePx}px]` : 'w-12 h-12',
      px: customSizePx || 48,
      iconClass: 'w-full h-full',
    },
  };

  const selectedSize = sizeMap[size] || sizeMap.md;
  const hasUploadedLogo = Boolean(logoUrl && logoUrl.trim() !== '' && !imageFailed);

  // Variant styling filters
  let filterStyle: React.CSSProperties = {};
  if (variant === 'inverted') {
    // Make uploaded dark logo white/crisp for dark backgrounds
    filterStyle = { filter: 'brightness(0) invert(1) drop-shadow(0 1px 2px rgba(0,0,0,0.4))' };
  } else if (variant === 'foil') {
    // Metallic gold / silver foil sheen for luxury business cards
    filterStyle = {
      filter: 'brightness(1.15) contrast(1.1) drop-shadow(0 1px 1px rgba(212, 175, 55, 0.4))',
    };
  } else if (variant === 'screen-print') {
    // Matte ink look for shirts/tote bags
    filterStyle = {
      filter: 'contrast(1.05) drop-shadow(0 1px 1px rgba(0,0,0,0.25))',
    };
  } else if (variant === 'subtle') {
    filterStyle = { opacity: 0.85 };
  }

  const containerStyle: React.CSSProperties = {
    ...(backgroundColor ? { backgroundColor } : {}),
    ...(customSizePx ? { width: `${customSizePx}px`, height: `${customSizePx}px` } : {}),
  };

  return (
    <div
      className={`inline-flex items-center justify-center relative select-none shrink-0 transition-transform ${
        customSizePx ? '' : selectedSize.box
      } ${
        showBackground
          ? 'rounded-2xl p-2 shadow-xs border border-white/20'
          : ''
      } ${className}`}
      style={containerStyle}
    >
      {hasUploadedLogo ? (
        <img
          src={logoUrl}
          alt={brandName ? `Logótipo ${brandName}` : 'Logótipo da Empresa'}
          onError={() => setImageFailed(true)}
          className="max-w-full max-h-full w-auto h-auto object-contain transition-all duration-300"
          style={filterStyle}
        />
      ) : (
        <div
          className={`flex items-center justify-center ${selectedSize.iconClass}`}
          style={{ color: color || 'currentColor' }}
        >
          <DynamicIcon
            name={iconName}
            className={`${selectedSize.iconClass} stroke-[2.2] drop-shadow-2xs`}
          />
        </div>
      )}
    </div>
  );
};
