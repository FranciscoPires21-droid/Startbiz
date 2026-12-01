import React, { useState } from 'react';
import {
  BrandAnalysisProfile,
  MockupVariantConfig,
} from '../types';
import { hexWithAlpha } from '../utils/brandMockupEngine';
import { BrandLogoRenderer } from './BrandLogoRenderer';

interface MockupSceneRendererProps {
  mockupId: string;
  analysis: BrandAnalysisProfile;
  variant: MockupVariantConfig;
  lighting: 'light' | 'dark';
  large?: boolean;
}

function StudioBackdrop({
  lighting,
  variant,
  analysis,
  children,
  className = '',
}: {
  lighting: 'light' | 'dark';
  variant: MockupVariantConfig;
  analysis: BrandAnalysisProfile;
  children: React.ReactNode;
  className?: string;
}) {
  const isDark = lighting === 'dark' || variant.surfaceTone === 'dark';
  const isBrandTone = variant.surfaceTone === 'brand';

  const bgStyle: React.CSSProperties = isDark
    ? {
        background: `radial-gradient(circle at 50% 25%, ${hexWithAlpha(
          analysis.primaryColor,
          0.22
        )} 0%, #101521 55%, #090C14 100%)`,
      }
    : isBrandTone
    ? {
        background: `radial-gradient(circle at 30% 20%, #FFFFFF 0%, ${hexWithAlpha(
          analysis.softBgColor,
          0.95
        )} 60%, ${hexWithAlpha(analysis.accentColor, 0.22)} 100%)`,
      }
    : {
        background:
          'radial-gradient(circle at 45% 25%, #F8FAFC 0%, #EBEEF3 58%, #DDE2EA 100%)',
      };

  return (
    <div
      className={`relative w-full h-full overflow-hidden flex items-center justify-center select-none ${className}`}
      style={bgStyle}
    >
      {children}
    </div>
  );
}

function PhotoFallbackWrapper({
  src,
  alt,
  children,
  fallback,
}: {
  src: string;
  alt: string;
  children: (loaded: boolean) => React.ReactNode;
  fallback: React.ReactNode;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <>{fallback}</>;
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="hidden"
      />
      {children(true)}
    </div>
  );
}

export const MockupSceneRenderer: React.FC<MockupSceneRendererProps> = ({
  mockupId,
  analysis,
  variant,
  lighting,
  large = false,
}) => {
  const {
    brandName,
    slogan,
    iconName,
    uploadedLogoUrl,
    primaryColor,
    secondaryColor,
    accentColor,
    softBgColor,
    onPrimaryText,
    typography,
    contact,
    featuredOffering,
    sectorFocus,
  } = analysis;

  const isDarkStage = lighting === 'dark' || variant.surfaceTone === 'dark';
  const isBrandTone = variant.surfaceTone === 'brand';
  const displayName = typography.uppercaseName
    ? brandName.toUpperCase()
    : brandName;
  const headingStyle: React.CSSProperties = {
    fontFamily: typography.headingFontCss,
    fontWeight: typography.headingWeight,
    letterSpacing: typography.nameLetterSpacing,
  };
  const bodyStyle: React.CSSProperties = {
    fontFamily: typography.bodyFontCss,
  };

  // =========================================================================
  // 1. PAPELARIA
  // =========================================================================
  if (mockupId === 'business-cards') {
    const frontBg = isBrandTone
      ? primaryColor
      : variant.surfaceTone === 'dark'
      ? '#111622'
      : '#FFFFFF';
    const frontText =
      frontBg === '#FFFFFF' ? '#0F172A' : frontBg === primaryColor ? onPrimaryText : '#FFFFFF';
    const frontLogoColor =
      frontBg === '#FFFFFF' ? primaryColor : accentColor;

    return (
      <StudioBackdrop lighting={lighting} variant={variant} analysis={analysis}>
        <div
          className={`relative w-[88%] max-w-[440px] aspect-[16/10] flex items-center justify-center ${
            large ? 'scale-105' : ''
          }`}
        >
          {/* Ambient studio cast shadow */}
          <div className="absolute bottom-3 inset-x-10 h-10 bg-black/35 blur-2xl rounded-full" />

          {/* Back card (details side) */}
          <div
            className="absolute w-[66%] aspect-[1.62/1] rounded-lg border p-4 flex flex-col justify-between translate-x-[17%] translate-y-[11%] rotate-[5deg] shadow-xl bg-[#FAF9F6] text-slate-900 border-slate-200/90"
            style={{
              boxShadow:
                '0 22px 35px -12px rgba(15,23,42,0.35), inset 0 1px 0 rgba(255,255,255,0.9)',
            }}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
              <div className="flex items-center gap-1.5 min-w-0">
                <BrandLogoRenderer
                  logoUrl={uploadedLogoUrl}
                  iconName={iconName}
                  brandName={brandName}
                  size="xs"
                  color={primaryColor}
                />
                <span
                  className="text-[10px] truncate text-slate-900"
                  style={headingStyle}
                >
                  {displayName}
                </span>
              </div>
              <span className="text-[7px] font-mono text-slate-400 shrink-0">
                DIREÇÃO
              </span>
            </div>

            <div className="space-y-0.5 text-[8px] text-slate-600" style={bodyStyle}>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">Email</span>
                <span className="font-semibold text-slate-800 truncate">{contact.email}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">Web</span>
                <span className="font-semibold text-slate-800 truncate">{contact.domain}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">Tel</span>
                <span className="font-semibold text-slate-800">{contact.phone}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-slate-200/70">
              <span className="text-[7px] text-slate-500 truncate max-w-[140px]">
                {contact.location}
              </span>
              <span
                className="w-8 h-1 rounded-full"
                style={{ backgroundColor: primaryColor }}
              />
            </div>
          </div>

          {/* Front card */}
          <div
            className="absolute w-[66%] aspect-[1.62/1] rounded-lg p-5 flex flex-col items-center justify-center text-center -translate-x-[15%] -translate-y-[9%] -rotate-[3deg] border transition-transform duration-300"
            style={{
              backgroundColor: frontBg,
              color: frontText,
              borderColor:
                frontBg === '#FFFFFF' ? '#E2E8F0' : 'rgba(255,255,255,0.14)',
              boxShadow:
                '0 28px 46px -14px rgba(15,23,42,0.5), inset 0 1px 0 rgba(255,255,255,0.22)',
            }}
          >
            <div className="absolute inset-0 rounded-lg bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none" />
            <BrandLogoRenderer
              logoUrl={uploadedLogoUrl}
              iconName={iconName}
              brandName={brandName}
              size="md"
              color={frontLogoColor}
            />
            <div
              className="mt-2 text-sm sm:text-base leading-tight max-w-full truncate"
              style={headingStyle}
            >
              {displayName}
            </div>
            <div
              className="mt-1 text-[8px] opacity-80 max-w-[85%] truncate"
              style={bodyStyle}
            >
              {slogan}
            </div>
          </div>
        </div>
      </StudioBackdrop>
    );
  }

  if (mockupId === 'envelope') {
    const envBody = isBrandTone ? softBgColor : '#FCFCFA';
    const flapColor = isBrandTone ? primaryColor : '#F1EFEA';
    const sealBg = primaryColor;

    return (
      <StudioBackdrop lighting={lighting} variant={variant} analysis={analysis}>
        <div className="relative w-[84%] max-w-[420px] aspect-[16/10] flex items-center justify-center">
          <div className="absolute bottom-3 inset-x-8 h-8 bg-black/30 blur-xl rounded-full" />
          <div
            className="relative w-[86%] aspect-[1.85/1] rounded-md border overflow-hidden flex flex-col justify-between p-4 -rotate-[2deg]"
            style={{
              backgroundColor: envBody,
              borderColor: hexWithAlpha(primaryColor, 0.25),
              boxShadow: '0 24px 40px -14px rgba(15,23,42,0.38)',
            }}
          >
            {/* Envelope top flap */}
            <svg
              viewBox="0 0 400 110"
              className="absolute top-0 inset-x-0 w-full pointer-events-none"
              preserveAspectRatio="none"
            >
              <polygon
                points="0,0 400,0 200,92"
                fill={flapColor}
                opacity={isBrandTone ? 0.92 : 0.98}
              />
              <polyline
                points="0,0 200,92 400,0"
                fill="none"
                stroke={hexWithAlpha(primaryColor, 0.35)}
                strokeWidth="1.5"
              />
            </svg>

            {/* Brand wax/paper seal on flap tip */}
            <div
              className="relative z-10 mx-auto mt-8 w-10 h-10 rounded-full flex items-center justify-center shadow-md border-2 border-white/80"
              style={{ backgroundColor: sealBg }}
            >
              <BrandLogoRenderer
                logoUrl={uploadedLogoUrl}
                iconName={iconName}
                brandName={brandName}
                size="xs"
                color={onPrimaryText}
              />
            </div>

            {/* Bottom sender strip */}
            <div className="relative z-10 flex items-end justify-between pt-2">
              <div>
                <div
                  className="text-xs text-slate-900"
                  style={headingStyle}
                >
                  {displayName}
                </div>
                <div className="text-[8px] text-slate-600" style={bodyStyle}>
                  {contact.location} · {contact.domain}
                </div>
              </div>
              <div
                className="h-1.5 w-16 rounded-full"
                style={{ backgroundColor: accentColor }}
              />
            </div>
          </div>
        </div>
      </StudioBackdrop>
    );
  }

  if (mockupId === 'letterhead') {
    return (
      <StudioBackdrop lighting={lighting} variant={variant} analysis={analysis}>
        <div className="relative w-[82%] max-w-[390px] h-[88%] flex items-center justify-center">
          <div className="absolute bottom-2 inset-x-10 h-8 bg-black/35 blur-xl rounded-full" />
          {/* Secondary backing sheet */}
          <div className="absolute w-[62%] aspect-[1/1.41] bg-slate-100 border border-slate-300/80 rounded-sm translate-x-4 translate-y-2 rotate-[3deg] shadow-md" />
          {/* Primary A4 sheet */}
          <div
            className="relative w-[62%] aspect-[1/1.41] bg-white rounded-sm border border-slate-200 p-4 sm:p-5 flex flex-col justify-between -rotate-[1.5deg] text-slate-900"
            style={{
              boxShadow: '0 22px 42px -12px rgba(15,23,42,0.36)',
            }}
          >
            <div>
              {/* Letterhead Top Band */}
              <div
                className="flex items-center justify-between pb-2.5 border-b-2"
                style={{ borderColor: primaryColor }}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <BrandLogoRenderer
                    logoUrl={uploadedLogoUrl}
                    iconName={iconName}
                    brandName={brandName}
                    size="xs"
                    color={primaryColor}
                  />
                  <div className="min-w-0">
                    <div
                      className="text-[10px] truncate"
                      style={{ ...headingStyle, color: primaryColor }}
                    >
                      {displayName}
                    </div>
                    <div className="text-[6.5px] text-slate-500 truncate">
                      {slogan}
                    </div>
                  </div>
                </div>
                <span className="text-[6.5px] font-mono text-slate-400 shrink-0">
                  {sectorFocus === 'food' ? 'MENU OFICIAL' : 'DOC · 2026'}
                </span>
              </div>

              {/* Clean editorial lines */}
              <div className="mt-4 space-y-2">
                <div className="text-[8px] font-bold text-slate-800">
                  {sectorFocus === 'food'
                    ? `Seleção da Casa — ${featuredOffering.title}`
                    : `Apresentação Comercial · ${featuredOffering.title}`}
                </div>
                <div className="space-y-1.5">
                  <div className="h-1.5 bg-slate-200 rounded w-full" />
                  <div className="h-1.5 bg-slate-200 rounded w-11/12" />
                  <div className="h-1.5 bg-slate-100 rounded w-4/5" />
                </div>

                {/* Highlight Quote Block */}
                <div
                  className="mt-3 p-2 rounded border text-[7.5px]"
                  style={{
                    backgroundColor: hexWithAlpha(softBgColor, 0.7),
                    borderColor: hexWithAlpha(primaryColor, 0.25),
                  }}
                >
                  <div className="font-bold" style={{ color: primaryColor }}>
                    {featuredOffering.title}
                  </div>
                  <div className="text-slate-600 font-mono tabular-nums mt-0.5">
                    Valor base: {featuredOffering.priceFormatted}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[6.5px] text-slate-500">
              <span className="truncate">{contact.email}</span>
              <span className="truncate">{contact.domain}</span>
            </div>
          </div>
        </div>
      </StudioBackdrop>
    );
  }

  if (mockupId === 'folder') {
    const coverBg = isBrandTone ? primaryColor : '#1E293B';
    const coverText = coverBg === primaryColor ? onPrimaryText : '#FFFFFF';
    return (
      <StudioBackdrop lighting={lighting} variant={variant} analysis={analysis}>
        <div className="relative w-[84%] max-w-[420px] aspect-[16/10] flex items-center justify-center">
          <div className="absolute bottom-2 inset-x-8 h-8 bg-black/35 blur-xl rounded-full" />
          <div className="relative w-[82%] h-[82%] flex items-stretch shadow-2xl rounded-lg overflow-hidden border border-black/15 -rotate-[1.5deg]">
            {/* Left Inside Pocket */}
            <div className="w-1/2 bg-[#FAF9F6] border-r border-slate-200 relative p-3.5 flex flex-col justify-between text-slate-800">
              <div className="space-y-1">
                <span className="text-[7px] font-mono text-slate-400">
                  DOSSIER COMERCIAL
                </span>
                <div className="text-[10px] font-bold text-slate-900 truncate">
                  {featuredOffering.title}
                </div>
                <div className="h-1 bg-slate-200 rounded w-4/5" />
                <div className="h-1 bg-slate-200 rounded w-3/5" />
              </div>

              {/* Pocket Fold */}
              <div
                className="h-[46%] -mx-3.5 -mb-3.5 p-3 border-t flex flex-col justify-between"
                style={{
                  backgroundColor: hexWithAlpha(accentColor, 0.25),
                  borderColor: hexWithAlpha(primaryColor, 0.25),
                }}
              >
                <div className="w-12 h-7 bg-white rounded-xs border border-slate-200 shadow-2xs p-1 flex items-center gap-1">
                  <BrandLogoRenderer
                    logoUrl={uploadedLogoUrl}
                    iconName={iconName}
                    brandName={brandName}
                    size="xs"
                    color={primaryColor}
                  />
                </div>
                <span className="text-[7px] text-slate-600 truncate">
                  {contact.domain}
                </span>
              </div>
            </div>

            {/* Right Front Cover */}
            <div
              className="w-1/2 p-4 flex flex-col items-center justify-center text-center relative"
              style={{ backgroundColor: coverBg, color: coverText }}
            >
              <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/20 to-transparent" />
              <BrandLogoRenderer
                logoUrl={uploadedLogoUrl}
                iconName={iconName}
                brandName={brandName}
                size="md"
                color={coverBg === primaryColor ? accentColor : accentColor}
              />
              <div className="mt-2 text-sm truncate max-w-full" style={headingStyle}>
                {displayName}
              </div>
              <div className="mt-1 text-[7.5px] opacity-80 line-clamp-2" style={bodyStyle}>
                {slogan}
              </div>
            </div>
          </div>
        </div>
      </StudioBackdrop>
    );
  }

  // =========================================================================
  // 2. EMBALAGENS
  // =========================================================================
  if (mockupId === 'rigid-box') {
    const boxFallback = (
      <div className="w-56 h-48 rounded-2xl bg-white border border-slate-200 shadow-xl flex flex-col items-center justify-center p-5 text-center">
        <BrandLogoRenderer
          logoUrl={uploadedLogoUrl}
          iconName={iconName}
          brandName={brandName}
          size="md"
          color={primaryColor}
        />
        <span className="mt-2 text-sm font-bold text-slate-900" style={headingStyle}>
          {displayName}
        </span>
      </div>
    );

    // Exact isometric plane transforms matching /assets/aistudio/image_73d79188.png (631x485)
    return (
      <div className="relative w-full h-full bg-[#C6C7CB] flex items-center justify-center overflow-hidden">
        <PhotoFallbackWrapper
          src="/assets/aistudio/image_73d79188.png"
          alt="Caixa rígida 3D de produto em estúdio"
          fallback={boxFallback}
        >
          {() => (
            <svg
              viewBox="0 0 631 485"
              className="w-full h-full object-cover"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <clipPath id="box-lid-clip">
                  <rect x="0" y="0" width="300" height="300" />
                </clipPath>
                <clipPath id="box-front-clip">
                  <rect x="0" y="0" width="250" height="120" />
                </clipPath>
              </defs>

              <image
                href="/assets/aistudio/image_73d79188.png"
                x="0"
                y="0"
                width="631"
                height="485"
                preserveAspectRatio="xMidYMid slice"
              />

              {/* Top Lid Isometric Application (Left=(117,160), Back=(360,99), Front=(271,257)) */}
              <g
                transform="matrix(0.81 -0.2033 0.5133 0.3233 117 160)"
                clipPath="url(#box-lid-clip)"
                style={{ mixBlendMode: 'multiply' }}
              >
                {isBrandTone && (
                  <rect
                    x="0"
                    y="0"
                    width="300"
                    height="300"
                    fill={hexWithAlpha(softBgColor, 0.85)}
                  />
                )}
                {/* Crisp brand accent ribbon across lid */}
                <rect
                  x="0"
                  y="24"
                  width="300"
                  height="16"
                  fill={primaryColor}
                  opacity="0.9"
                />
                {/* Center seal + Brand Wordmark */}
                <circle
                  cx="150"
                  cy="128"
                  r="40"
                  fill={primaryColor}
                  opacity="0.95"
                />
                <foreignObject x="122" y="100" width="56" height="56">
                  <div className="w-full h-full flex items-center justify-center">
                    <BrandLogoRenderer
                      logoUrl={uploadedLogoUrl}
                      iconName={iconName}
                      brandName={brandName}
                      size="sm"
                      color={onPrimaryText}
                    />
                  </div>
                </foreignObject>
                <text
                  x="150"
                  y="205"
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="24"
                  fontWeight={typography.headingWeight}
                  fontFamily={typography.canvasHeadingFamily}
                  letterSpacing={typography.uppercaseName ? '3' : '0.5'}
                >
                  {displayName.slice(0, 18)}
                </text>
                <text
                  x="150"
                  y="234"
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="11"
                  fontFamily={typography.canvasBodyFamily}
                >
                  {slogan.slice(0, 34)}
                </text>
              </g>

              {/* Front-Right Side Face Isometric Strip */}
              <g
                transform="matrix(0.972 -0.244 0 0.9917 271 257)"
                clipPath="url(#box-front-clip)"
                style={{ mixBlendMode: 'multiply' }}
              >
                <rect x="0" y="92" width="250" height="28" fill={primaryColor} opacity="0.88" />
                <text
                  x="125"
                  y="110"
                  textAnchor="middle"
                  fill={onPrimaryText}
                  fontSize="10"
                  fontWeight="700"
                  fontFamily={typography.canvasBodyFamily}
                  letterSpacing="1.5"
                >
                  {contact.domain.toUpperCase()}
                </text>
              </g>
            </svg>
          )}
        </PhotoFallbackWrapper>
      </div>
    );
  }

  if (mockupId === 'shopping-bag') {
    const bagBody = isBrandTone
      ? primaryColor
      : variant.surfaceTone === 'dark'
      ? '#181A20'
      : '#F5F2EC';
    const bagText =
      bagBody === primaryColor
        ? onPrimaryText
        : bagBody === '#181A20'
        ? '#FFFFFF'
        : '#0F172A';
    const gussetBg =
      bagBody === primaryColor
        ? secondaryColor
        : bagBody === '#181A20'
        ? '#0E1015'
        : '#E5DFD3';
    const logoCol = bagBody === '#F5F2EC' ? primaryColor : accentColor;

    return (
      <StudioBackdrop lighting={lighting} variant={variant} analysis={analysis}>
        <div className="relative w-64 h-64 flex flex-col items-center justify-center">
          <div className="absolute bottom-4 w-44 h-7 bg-black/35 blur-xl rounded-full" />

          {/* Twisted Cord Handles */}
          <div className="flex justify-center gap-12 -mb-3 z-0">
            <div className="w-12 h-12 border-[3.5px] border-[#C4B7A6] rounded-t-full" />
          </div>

          {/* Bag Body + Side Gusset */}
          <div className="relative flex items-stretch z-10 shadow-2xl">
            <div
              className="w-40 h-44 rounded-bl-sm rounded-tl-xs border-y border-l border-black/10 p-4 flex flex-col items-center justify-center text-center relative"
              style={{ backgroundColor: bagBody, color: bagText }}
            >
              {/* Top Fold Crease */}
              <div className="absolute top-3 inset-x-0 h-[1px] bg-black/10" />
              <BrandLogoRenderer
                logoUrl={uploadedLogoUrl}
                iconName={iconName}
                brandName={brandName}
                size="md"
                color={logoCol}
              />
              <div
                className="mt-2.5 text-sm truncate max-w-full"
                style={headingStyle}
              >
                {displayName}
              </div>
              <div className="mt-1 text-[7.5px] opacity-80 truncate max-w-full" style={bodyStyle}>
                {slogan}
              </div>
            </div>

            {/* Side Gusset */}
            <div
              className="w-8 h-44 rounded-r-sm border-y border-r border-black/15 relative overflow-hidden"
              style={{
                backgroundColor: gussetBg,
                transform: 'skewY(-12deg) translateY(-3px)',
              }}
            >
              <div className="absolute inset-0 bg-black/10" />
            </div>
          </div>
        </div>
      </StudioBackdrop>
    );
  }

  if (mockupId === 'hang-tag') {
    const tagBg = isBrandTone ? primaryColor : isDarkStage ? '#141923' : '#FAF8F5';
    const tagText = tagBg === primaryColor ? onPrimaryText : isDarkStage ? '#FFFFFF' : '#0F172A';

    return (
      <StudioBackdrop lighting={lighting} variant={variant} analysis={analysis}>
        <div className="relative w-64 h-64 flex items-center justify-center">
          <div className="absolute bottom-4 w-36 h-7 bg-black/35 blur-xl rounded-full" />
          {/* Secondary Kraft Back Tag */}
          <div className="absolute w-32 h-48 rounded-lg bg-[#D6C7B2] border border-[#BFA98E] translate-x-6 translate-y-2 rotate-[12deg] shadow-lg" />

          {/* Main Brand Hang Tag */}
          <div
            className="relative w-32 h-48 rounded-lg border p-3.5 flex flex-col items-center justify-between -rotate-[5deg] shadow-2xl"
            style={{
              backgroundColor: tagBg,
              color: tagText,
              borderColor: hexWithAlpha(primaryColor, 0.28),
            }}
          >
            {/* Cord & Brass Eyelet */}
            <div className="flex flex-col items-center">
              <div className="w-[1.5px] h-8 bg-[#A89882] -mt-10 mb-1" />
              <div className="w-3.5 h-3.5 rounded-full border-2 border-[#C8A464] bg-slate-900/20" />
            </div>

            <div className="flex flex-col items-center text-center my-auto">
              <BrandLogoRenderer
                logoUrl={uploadedLogoUrl}
                iconName={iconName}
                brandName={brandName}
                size="sm"
                color={tagBg === primaryColor ? accentColor : primaryColor}
              />
              <div className="mt-2 text-xs truncate max-w-[100px]" style={headingStyle}>
                {displayName}
              </div>
              <div className="mt-0.5 text-[7px] opacity-75 line-clamp-2" style={bodyStyle}>
                {featuredOffering.title}
              </div>
            </div>

            <div className="w-full pt-1.5 border-t border-current/15 flex items-center justify-between text-[8px] font-mono tabular-nums">
              <span>ED. OFICIAL</span>
              <span className="font-bold">{featuredOffering.priceFormatted}</span>
            </div>
          </div>
        </div>
      </StudioBackdrop>
    );
  }

  if (mockupId === 'vessel-packaging') {
    // Cosmetics/Beauty gets a bespoke frosted dropper bottle; all other sectors (and variation 1) get the real studio ceramic mug photo
    if (sectorFocus === 'cosmetics' && variant.index !== 2) {
      return (
        <StudioBackdrop lighting={lighting} variant={variant} analysis={analysis}>
          <div className="relative w-64 h-64 flex items-center justify-center">
            <div className="absolute bottom-5 w-40 h-7 bg-black/40 blur-xl rounded-full" />
            {/* Accompanying Luxury Box behind bottle */}
            <div
              className="w-24 h-44 rounded-sm border shadow-xl translate-x-10 translate-y-2 flex flex-col items-center justify-end p-3"
              style={{
                backgroundColor: primaryColor,
                color: onPrimaryText,
                borderColor: 'rgba(255,255,255,0.2)',
              }}
            >
              <span className="text-[8px] font-mono tracking-widest opacity-80">
                30 ML
              </span>
            </div>

            {/* Frosted Glass Serum Bottle */}
            <div className="relative -translate-x-8 flex flex-col items-center z-10">
              {/* Dropper Pipette */}
              <div className="w-5 h-5 rounded-t-full bg-slate-900" />
              <div className="w-7 h-3 bg-gradient-to-r from-amber-300 via-amber-100 to-amber-400 border-y border-amber-500/40" />
              {/* Glass Body */}
              <div
                className="w-24 h-36 rounded-xl border border-white/60 shadow-2xl relative overflow-hidden flex items-center justify-center p-2"
                style={{
                  background: `linear-gradient(105deg, ${hexWithAlpha(
                    softBgColor,
                    0.96
                  )} 0%, #FFFFFF 45%, ${hexWithAlpha(accentColor, 0.45)} 100%)`,
                }}
              >
                {/* Vertical Glass Specular Highlight */}
                <div className="absolute inset-y-2 left-2.5 w-2 bg-white/65 blur-[1px] rounded-full pointer-events-none" />
                {/* Matte Paper Label */}
                <div className="w-full py-4 px-2 bg-white/95 border border-slate-200 shadow-xs text-center flex flex-col items-center">
                  <BrandLogoRenderer
                    logoUrl={uploadedLogoUrl}
                    iconName={iconName}
                    brandName={brandName}
                    size="xs"
                    color={primaryColor}
                  />
                  <div
                    className="mt-1 text-[9px] text-slate-900 truncate max-w-full"
                    style={headingStyle}
                  >
                    {displayName}
                  </div>
                  <div className="text-[6.5px] text-slate-500 truncate max-w-full">
                    {featuredOffering.title}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </StudioBackdrop>
      );
    }

    // Real Ceramic Studio Mug Photo (/assets/aistudio/image_25f185b5.png · 625x417)
    return (
      <div className="relative w-full h-full bg-[#929292] flex items-center justify-center overflow-hidden">
        <PhotoFallbackWrapper
          src="/assets/aistudio/image_25f185b5.png"
          alt="Caneca cerâmica em fotografia de estúdio"
          fallback={
            <div className="text-white text-xs font-bold">{brandName}</div>
          }
        >
          {() => (
            <svg
              viewBox="0 0 625 417"
              className="w-full h-full object-cover"
              xmlns="http://www.w3.org/2000/svg"
            >
              <image
                href="/assets/aistudio/image_25f185b5.png"
                x="0"
                y="0"
                width="625"
                height="417"
                preserveAspectRatio="xMidYMid slice"
              />
              {/* Cylindrical Ceramic Print Integration (centered on mug face ~ 310, 240) */}
              <g style={{ mixBlendMode: 'multiply' }} opacity="0.92">
                {isBrandTone && (
                  <rect
                    x="245"
                    y="196"
                    width="126"
                    height="92"
                    rx="10"
                    fill={hexWithAlpha(softBgColor, 0.85)}
                    stroke={primaryColor}
                    strokeWidth="2"
                  />
                )}
                <foreignObject x="268" y="182" width="80" height="54">
                  <div className="w-full h-full flex items-center justify-center">
                    <BrandLogoRenderer
                      logoUrl={uploadedLogoUrl}
                      iconName={iconName}
                      brandName={brandName}
                      size="md"
                      variant="screen-print"
                      color={primaryColor}
                    />
                  </div>
                </foreignObject>
                <text
                  x="308"
                  y="252"
                  textAnchor="middle"
                  fill={primaryColor}
                  fontSize="16"
                  fontWeight={typography.headingWeight}
                  fontFamily={typography.canvasHeadingFamily}
                  letterSpacing={typography.uppercaseName ? '1.8' : '0.3'}
                >
                  {displayName.slice(0, 15)}
                </text>
                <text
                  x="308"
                  y="270"
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="8.5"
                  fontFamily={typography.canvasBodyFamily}
                >
                  {slogan.slice(0, 26)}
                </text>
              </g>
            </svg>
          )}
        </PhotoFallbackWrapper>
      </div>
    );
  }

  // =========================================================================
  // 3. DIGITAL
  // =========================================================================
  if (mockupId === 'website-desktop') {
    const heroBg = isDarkStage ? '#0F172A' : '#FFFFFF';
    const heroText = isDarkStage ? '#FFFFFF' : '#0F172A';
    return (
      <StudioBackdrop lighting={lighting} variant={variant} analysis={analysis}>
        <div className="relative w-[88%] max-w-[440px] aspect-[16/10] flex items-center justify-center">
          <div className="absolute bottom-1 inset-x-6 h-7 bg-black/35 blur-xl rounded-full" />
          <div
            className="w-full h-full rounded-xl border border-slate-300/60 overflow-hidden shadow-2xl flex flex-col"
            style={{ backgroundColor: heroBg, color: heroText }}
          >
            {/* Browser Chrome */}
            <div className="h-6 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 px-3 flex items-center justify-between text-[8px] text-slate-500">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-slate-300" />
                <span className="w-2 h-2 rounded-full bg-slate-300" />
                <span className="w-2 h-2 rounded-full bg-slate-300" />
              </div>
              <span className="font-mono bg-white px-2.5 py-0.5 rounded text-slate-600 border border-slate-200 truncate max-w-[180px]">
                https://{contact.domain}
              </span>
              <span className="w-4" />
            </div>

            {/* Site Top Navigation */}
            <div className="px-4 py-2 border-b border-black/5 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <BrandLogoRenderer
                  logoUrl={uploadedLogoUrl}
                  iconName={iconName}
                  brandName={brandName}
                  size="xs"
                  color={primaryColor}
                />
                <span className="text-[10px] font-bold" style={headingStyle}>
                  {displayName}
                </span>
              </div>
              <div className="flex items-center gap-3 text-[7.5px] opacity-70">
                <span>Produtos</span>
                <span>Sobre</span>
                <span>Contacto</span>
              </div>
            </div>

            {/* Hero Split Inside Browser */}
            <div className="flex-1 grid grid-cols-12 gap-3 p-4 items-center">
              <div className="col-span-7 space-y-1.5 text-left">
                <div
                  className="text-xs sm:text-sm leading-tight"
                  style={headingStyle}
                >
                  {displayName}
                </div>
                <p className="text-[8px] opacity-75 line-clamp-2" style={bodyStyle}>
                  {slogan}
                </p>
                <div className="pt-1 flex items-center gap-2">
                  <span
                    className="px-2.5 py-1 rounded text-[7.5px] font-bold"
                    style={{ backgroundColor: primaryColor, color: onPrimaryText }}
                  >
                    Explorar {featuredOffering.title.split(' ')[0]}
                  </span>
                </div>
              </div>

              <div
                className="col-span-5 h-24 rounded-lg border p-2.5 flex flex-col justify-between text-left"
                style={{
                  backgroundColor: hexWithAlpha(softBgColor, 0.9),
                  borderColor: hexWithAlpha(primaryColor, 0.25),
                }}
              >
                <span className="text-[7px] font-mono text-slate-500 uppercase">
                  Destaque
                </span>
                <div>
                  <div className="text-[9px] font-bold text-slate-900 truncate">
                    {featuredOffering.title}
                  </div>
                  <div
                    className="text-[10px] font-extrabold font-mono tabular-nums"
                    style={{ color: primaryColor }}
                  >
                    {featuredOffering.priceFormatted}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </StudioBackdrop>
    );
  }

  if (mockupId === 'mobile-app') {
    // Real Angled Floating Smartphone (/assets/aistudio/image_fd478866.png · 738x414)
    const screenBg = isDarkStage ? '#0D1322' : '#FFFFFF';
    const screenText = isDarkStage ? '#F8FAFC' : '#0F172A';

    return (
      <div className="relative w-full h-full bg-[#EDF1F7] flex items-center justify-center overflow-hidden">
        <PhotoFallbackWrapper
          src="/assets/aistudio/image_fd478866.png"
          alt="Smartphone angular em estúdio"
          fallback={
            <div className="text-slate-900 text-xs font-bold">{brandName}</div>
          }
        >
          {() => (
            <svg
              viewBox="0 0 738 414"
              className="w-full h-full object-cover"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <clipPath id="phone-screen-clip">
                  <rect x="0" y="0" width="240" height="400" rx="8" />
                </clipPath>
                <linearGradient id="glass-glare" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
                  <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.02" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
              </defs>

              <image
                href="/assets/aistudio/image_fd478866.png"
                x="0"
                y="0"
                width="738"
                height="414"
                preserveAspectRatio="xMidYMid slice"
              />

              {/* Exact Perspective Screen Mapping (Origin=(255,149), u=(103,-56), v=(140,147)) */}
              <g
                transform="matrix(0.42917 -0.23333 0.35 0.3675 255 149)"
                clipPath="url(#phone-screen-clip)"
              >
                <rect x="0" y="0" width="240" height="400" fill={screenBg} />
                {/* App Top Header */}
                <rect x="0" y="0" width="240" height="62" fill={primaryColor} />
                <foreignObject x="16" y="18" width="28" height="28">
                  <div className="w-full h-full flex items-center justify-center">
                    <BrandLogoRenderer
                      logoUrl={uploadedLogoUrl}
                      iconName={iconName}
                      brandName={brandName}
                      size="xs"
                      color={onPrimaryText}
                    />
                  </div>
                </foreignObject>
                <text
                  x="52"
                  y="37"
                  fill={onPrimaryText}
                  fontSize="15"
                  fontWeight={typography.headingWeight}
                  fontFamily={typography.canvasHeadingFamily}
                >
                  {displayName.slice(0, 14)}
                </text>

                {/* Hero Card Inside App */}
                <rect
                  x="16"
                  y="82"
                  width="208"
                  height="136"
                  rx="14"
                  fill={softBgColor}
                  stroke={hexWithAlpha(primaryColor, 0.2)}
                  strokeWidth="1.5"
                />
                <text
                  x="30"
                  y="112"
                  fill={primaryColor}
                  fontSize="10"
                  fontWeight="700"
                  fontFamily={typography.canvasBodyFamily}
                >
                  COLEÇÃO OFICIAL
                </text>
                <text
                  x="30"
                  y="138"
                  fill="#0F172A"
                  fontSize="16"
                  fontWeight={typography.headingWeight}
                  fontFamily={typography.canvasHeadingFamily}
                >
                  {featuredOffering.title.slice(0, 17)}
                </text>
                <text
                  x="30"
                  y="162"
                  fill="#475569"
                  fontSize="11"
                  fontFamily={typography.canvasBodyFamily}
                >
                  {slogan.slice(0, 26)}
                </text>
                <rect x="30" y="178" width="94" height="26" rx="8" fill={primaryColor} />
                <text
                  x="77"
                  y="195"
                  textAnchor="middle"
                  fill={onPrimaryText}
                  fontSize="10"
                  fontWeight="700"
                  fontFamily={typography.canvasBodyFamily}
                >
                  Ver Agora
                </text>

                {/* Product Price Tiles */}
                <rect
                  x="16"
                  y="236"
                  width="98"
                  height="86"
                  rx="12"
                  fill={isDarkStage ? '#1E293B' : '#F8FAFC'}
                  stroke={hexWithAlpha(primaryColor, 0.16)}
                />
                <text
                  x="28"
                  y="264"
                  fill={screenText}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily={typography.canvasBodyFamily}
                >
                  Preço
                </text>
                <text
                  x="28"
                  y="296"
                  fill={primaryColor}
                  fontSize="16"
                  fontWeight="800"
                  fontFamily={typography.canvasHeadingFamily}
                >
                  {featuredOffering.priceFormatted}
                </text>

                <rect
                  x="126"
                  y="236"
                  width="98"
                  height="86"
                  rx="12"
                  fill={isDarkStage ? '#1E293B' : '#F8FAFC'}
                  stroke={hexWithAlpha(primaryColor, 0.16)}
                />
                <text
                  x="138"
                  y="264"
                  fill={screenText}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily={typography.canvasBodyFamily}
                >
                  Contacto
                </text>
                <text
                  x="138"
                  y="292"
                  fill={secondaryColor}
                  fontSize="10"
                  fontWeight="600"
                  fontFamily={typography.canvasBodyFamily}
                >
                  {contact.handle.slice(0, 13)}
                </text>

                {/* Glass Glare */}
                <rect x="0" y="0" width="240" height="400" fill="url(#glass-glare)" />
              </g>
            </svg>
          )}
        </PhotoFallbackWrapper>
      </div>
    );
  }

  if (mockupId === 'social-post') {
    const cardBg =
      variant.surfaceTone === 'dark'
        ? '#0F172A'
        : isBrandTone
        ? secondaryColor
        : primaryColor;
    const textCol = cardBg === '#0F172A' ? '#FFFFFF' : onPrimaryText;

    return (
      <StudioBackdrop lighting={lighting} variant={variant} analysis={analysis}>
        <div
          className="relative w-56 h-56 rounded-xl p-5 flex flex-col justify-between shadow-2xl overflow-hidden border border-white/15"
          style={{
            background: `linear-gradient(145deg, ${cardBg} 0%, ${secondaryColor} 100%)`,
            color: textCol,
          }}
        >
          <div
            className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full opacity-15 pointer-events-none"
            style={{ backgroundColor: accentColor }}
          />
          <div className="flex items-center justify-between text-[8px]">
            <div className="flex items-center gap-1.5">
              <BrandLogoRenderer
                logoUrl={uploadedLogoUrl}
                iconName={iconName}
                brandName={brandName}
                size="xs"
                color={accentColor}
              />
              <span className="font-bold">{displayName}</span>
            </div>
            <span className="opacity-75 font-mono">{contact.handle}</span>
          </div>

          <div className="space-y-1.5 my-auto">
            <span className="text-[8px] font-mono uppercase tracking-wider opacity-80">
              {featuredOffering.category}
            </span>
            <h4 className="text-base leading-tight" style={headingStyle}>
              {featuredOffering.title}
            </h4>
            <p className="text-[9px] opacity-85 line-clamp-2" style={bodyStyle}>
              {slogan}
            </p>
          </div>

          <div className="pt-2 border-t border-white/20 flex items-center justify-between text-[8px]">
            <span className="px-2.5 py-1 rounded bg-white text-slate-900 font-bold">
              Saber Mais
            </span>
            <span className="font-mono opacity-85">{contact.domain}</span>
          </div>
        </div>
      </StudioBackdrop>
    );
  }

  if (mockupId === 'email-signature') {
    return (
      <StudioBackdrop lighting={lighting} variant={variant} analysis={analysis}>
        <div className="w-[86%] max-w-[420px] bg-white rounded-xl border border-slate-200 shadow-2xl p-4 sm:p-5 text-left text-slate-900 space-y-3">
          <div className="space-y-1 border-b border-slate-100 pb-2.5 text-[9px] text-slate-400">
            <div>Com os melhores cumprimentos,</div>
            <div className="h-1.5 w-32 bg-slate-100 rounded" />
          </div>

          <div className="flex items-center gap-3.5">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-xs"
              style={{ backgroundColor: primaryColor }}
            >
              <BrandLogoRenderer
                logoUrl={uploadedLogoUrl}
                iconName={iconName}
                brandName={brandName}
                size="sm"
                color={onPrimaryText}
              />
            </div>
            <div className="min-w-0 flex-1 border-l-2 pl-3" style={{ borderColor: accentColor }}>
              <div className="text-xs text-slate-900 truncate" style={headingStyle}>
                {displayName}
              </div>
              <div className="text-[8.5px] font-semibold" style={{ color: primaryColor }}>
                Equipa Comercial · {contact.location}
              </div>
              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[7.5px] text-slate-600 font-mono">
                <span>{contact.email}</span>
                <span>{contact.phone}</span>
                <span>{contact.domain}</span>
              </div>
            </div>
          </div>
        </div>
      </StudioBackdrop>
    );
  }

  // =========================================================================
  // 4. VESTUÁRIO
  // =========================================================================
  if (mockupId === 'tshirt-flatlay') {
    // Real T-Shirt Studio Flatlay (/assets/aistudio/image_a92336ca.png · 601x510)
    return (
      <div className="relative w-full h-full bg-[#8D8E92] flex items-center justify-center overflow-hidden">
        <PhotoFallbackWrapper
          src="/assets/aistudio/image_a92336ca.png"
          alt="T-shirt de algodão em fotografia de estúdio"
          fallback={<div className="text-white text-xs">{brandName}</div>}
        >
          {() => (
            <svg
              viewBox="0 0 601 510"
              className="w-full h-full object-cover"
              xmlns="http://www.w3.org/2000/svg"
            >
              <image
                href="/assets/aistudio/image_a92336ca.png"
                x="0"
                y="0"
                width="601"
                height="510"
                preserveAspectRatio="xMidYMid slice"
              />
              {/* Woven Collar Neck Label */}
              <g style={{ mixBlendMode: 'multiply' }} opacity="0.88">
                <rect x="278" y="49" width="24" height="16" rx="2" fill={primaryColor} />
                <text
                  x="290"
                  y="59"
                  textAnchor="middle"
                  fill={onPrimaryText}
                  fontSize="5.5"
                  fontWeight="800"
                  fontFamily={typography.canvasBodyFamily}
                >
                  {brandName.slice(0, 5).toUpperCase()}
                </text>
              </g>

              {/* Chest Screen Print integrated directly onto cotton folds */}
              <g
                transform="rotate(-1.2 294 215)"
                style={{ mixBlendMode: 'multiply' }}
                opacity="0.91"
              >
                {isBrandTone && (
                  <rect
                    x="220"
                    y="164"
                    width="148"
                    height="102"
                    rx="12"
                    fill={hexWithAlpha(softBgColor, 0.72)}
                  />
                )}
                <foreignObject x="260" y="170" width="68" height="48">
                  <div className="w-full h-full flex items-center justify-center">
                    <BrandLogoRenderer
                      logoUrl={uploadedLogoUrl}
                      iconName={iconName}
                      brandName={brandName}
                      size="md"
                      variant="screen-print"
                      color={primaryColor}
                    />
                  </div>
                </foreignObject>
                <text
                  x="294"
                  y="236"
                  textAnchor="middle"
                  fill={primaryColor}
                  fontSize="17"
                  fontWeight={typography.headingWeight}
                  fontFamily={typography.canvasHeadingFamily}
                  letterSpacing={typography.uppercaseName ? '2' : '0.4'}
                >
                  {displayName.slice(0, 15)}
                </text>
                <text
                  x="294"
                  y="253"
                  textAnchor="middle"
                  fill="#334155"
                  fontSize="8.5"
                  fontFamily={typography.canvasBodyFamily}
                >
                  {slogan.slice(0, 28)}
                </text>
              </g>
            </svg>
          )}
        </PhotoFallbackWrapper>
      </div>
    );
  }

  if (mockupId === 'sweatshirt') {
    const garmentColor =
      variant.surfaceTone === 'brand'
        ? primaryColor
        : variant.surfaceTone === 'dark'
        ? '#18181B'
        : '#E5E7EB';
    const inkColor =
      garmentColor === '#E5E7EB' ? primaryColor : garmentColor === primaryColor ? onPrimaryText : '#FFFFFF';

    return (
      <StudioBackdrop lighting={lighting} variant={variant} analysis={analysis}>
        <div className="relative w-60 h-60 flex items-center justify-center">
          <svg viewBox="0 0 240 220" className="w-full h-full drop-shadow-[0_18px_28px_rgba(0,0,0,0.4)]">
            <path
              d="M78 30 C95 14 145 14 162 30 L220 62 L198 106 L172 92 L172 206 L68 206 L68 92 L42 106 L20 62 Z"
              fill={garmentColor}
            />
            <path
              d="M84 140 H156 L165 186 H75 Z"
              fill="rgba(0,0,0,0.08)"
              stroke="rgba(0,0,0,0.12)"
              strokeWidth="1.5"
            />
            <path d="M92 26 C120 42 148 26 148 26" stroke="rgba(0,0,0,0.18)" strokeWidth="3" fill="none" />
            <line x1="111" y1="36" x2="109" y2="68" stroke={inkColor} strokeWidth="2" strokeLinecap="round" opacity="0.8" />
            <line x1="129" y1="36" x2="131" y2="68" stroke={inkColor} strokeWidth="2" strokeLinecap="round" opacity="0.8" />
          </svg>
          <div className="absolute top-[41%] flex flex-col items-center text-center pointer-events-none">
            <BrandLogoRenderer
              logoUrl={uploadedLogoUrl}
              iconName={iconName}
              brandName={brandName}
              size="sm"
              variant="screen-print"
              color={inkColor}
            />
            <span
              className="mt-1 text-[10px] max-w-[96px] truncate"
              style={{ ...headingStyle, color: inkColor }}
            >
              {displayName}
            </span>
          </div>
        </div>
      </StudioBackdrop>
    );
  }

  if (mockupId === 'cap') {
    const capColor = isBrandTone ? primaryColor : isDarkStage ? '#1E293B' : '#27272A';
    const visorColor = isBrandTone ? secondaryColor : '#111827';
    const stitchColor = onPrimaryText === '#FFFFFF' ? '#FFFFFF' : accentColor;

    return (
      <StudioBackdrop lighting={lighting} variant={variant} analysis={analysis}>
        <div className="relative w-60 h-56 flex items-center justify-center">
          <div className="absolute bottom-6 w-40 h-6 bg-black/40 blur-xl rounded-full" />
          <svg viewBox="0 0 240 200" className="w-full h-full drop-shadow-2xl">
            {/* Crown */}
            <path d="M48 118 C48 56 192 56 192 118 Z" fill={capColor} />
            <path d="M120 58 V118" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
            {/* Visor */}
            <path d="M40 118 Q120 142 200 118 Q186 154 120 156 Q54 154 40 118 Z" fill={visorColor} />
            {/* Top Button */}
            <ellipse cx="120" cy="56" rx="7" ry="4" fill={visorColor} />
          </svg>
          <div className="absolute top-[37%] flex flex-col items-center text-center">
            <BrandLogoRenderer
              logoUrl={uploadedLogoUrl}
              iconName={iconName}
              brandName={brandName}
              size="xs"
              color={stitchColor}
            />
            <span
              className="text-[9px] mt-0.5 max-w-[82px] truncate"
              style={{ ...headingStyle, color: '#FFFFFF' }}
            >
              {displayName}
            </span>
          </div>
        </div>
      </StudioBackdrop>
    );
  }

  if (mockupId === 'uniform') {
    const isApron = sectorFocus === 'food' || sectorFocus === 'craft';
    const fabricCol = isBrandTone ? primaryColor : '#1E293B';
    const fabricText = fabricCol === primaryColor ? onPrimaryText : '#FFFFFF';

    return (
      <StudioBackdrop lighting={lighting} variant={variant} analysis={analysis}>
        <div className="relative w-60 h-60 flex items-center justify-center">
          <div className="absolute bottom-4 w-36 h-7 bg-black/35 blur-xl rounded-full" />
          {isApron ? (
            <div className="relative w-40 h-52 flex flex-col items-center">
              {/* Neck strap */}
              <div className="w-16 h-10 border-[4px] border-[#A88B68] rounded-t-full -mb-2" />
              {/* Apron Body */}
              <div
                className="w-36 h-40 rounded-b-xl border border-black/15 shadow-2xl p-3 flex flex-col items-center justify-between relative"
                style={{ backgroundColor: fabricCol, color: fabricText }}
              >
                <div className="pt-3 flex flex-col items-center text-center">
                  <BrandLogoRenderer
                    logoUrl={uploadedLogoUrl}
                    iconName={iconName}
                    brandName={brandName}
                    size="sm"
                    color={accentColor}
                  />
                  <span className="mt-1.5 text-[10px] truncate max-w-[110px]" style={headingStyle}>
                    {displayName}
                  </span>
                </div>
                <div className="w-24 h-10 rounded-t-sm border-t-2 border-x border-white/20 bg-black/15" />
              </div>
            </div>
          ) : (
            /* Corporate Polo Shirt */
            <div className="relative w-56 h-56 flex items-center justify-center">
              <svg viewBox="0 0 240 220" className="w-full h-full drop-shadow-2xl">
                <path
                  d="M84 26 L120 42 L156 26 L212 56 L192 98 L168 86 L168 202 H72 V86 L48 98 L28 56 Z"
                  fill={fabricCol}
                />
                <path d="M84 26 L120 46 L156 26 L146 20 L120 34 L94 20 Z" fill={accentColor} />
                <rect x="116" y="44" width="8" height="28" rx="2" fill="rgba(0,0,0,0.25)" />
              </svg>
              {/* Left-Chest Embroidered Crest */}
              <div className="absolute top-[37%] right-[31%] flex flex-col items-center">
                <BrandLogoRenderer
                  logoUrl={uploadedLogoUrl}
                  iconName={iconName}
                  brandName={brandName}
                  size="xs"
                  color={accentColor}
                />
                <span className="text-[6px] font-bold text-white mt-0.5 max-w-[44px] truncate">
                  {brandName}
                </span>
              </div>
            </div>
          )}
        </div>
      </StudioBackdrop>
    );
  }

  // =========================================================================
  // 5. PUBLICIDADE
  // =========================================================================
  if (mockupId === 'outdoor-billboard') {
    const boardBg = isDarkStage ? '#0B1120' : primaryColor;
    const boardText = boardBg === '#0B1120' ? '#FFFFFF' : onPrimaryText;

    return (
      <div
        className="relative w-full h-full flex flex-col items-center justify-end overflow-hidden p-4 pb-0"
        style={{
          background: isDarkStage
            ? 'linear-gradient(180deg, #090F1E 0%, #16223C 65%, #1E293B 100%)'
            : 'linear-gradient(180deg, #BAE6FD 0%, #E0F2FE 65%, #CBD5E1 100%)',
        }}
      >
        {/* Spotlight Wash */}
        <div className="w-[88%] max-w-[410px] flex flex-col items-center">
          {/* Top Lights */}
          <div className="flex justify-around w-3/4 mb-0.5">
            <span className="w-2 h-2 bg-slate-800 rounded-t-sm" />
            <span className="w-2 h-2 bg-slate-800 rounded-t-sm" />
            <span className="w-2 h-2 bg-slate-800 rounded-t-sm" />
          </div>

          {/* Billboard Frame */}
          <div
            className="w-full aspect-[16/9] rounded-md border-[5px] border-slate-800 shadow-2xl p-4 sm:p-5 flex items-center justify-between relative overflow-hidden"
            style={{ backgroundColor: boardBg, color: boardText }}
          >
            <div className="space-y-1.5 max-w-[65%] text-left z-10">
              <div className="text-sm sm:text-base leading-tight" style={headingStyle}>
                {displayName}
              </div>
              <p className="text-[9px] opacity-90 line-clamp-2" style={bodyStyle}>
                {slogan}
              </p>
              <div className="pt-1 flex items-center gap-2 text-[8px] font-mono">
                <span
                  className="px-2 py-0.5 rounded font-bold"
                  style={{ backgroundColor: accentColor, color: analysis.onAccentText }}
                >
                  {featuredOffering.priceFormatted}
                </span>
                <span className="opacity-85">{contact.domain}</span>
              </div>
            </div>

            <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-xs border border-white/20 flex items-center justify-center shrink-0 z-10">
              <BrandLogoRenderer
                logoUrl={uploadedLogoUrl}
                iconName={iconName}
                brandName={brandName}
                size="md"
                color={boardText}
              />
            </div>
          </div>

          {/* Steel Pylon Column */}
          <div className="w-7 h-12 bg-gradient-to-r from-slate-700 via-slate-500 to-slate-800 border-x border-slate-900" />
        </div>
      </div>
    );
  }

  if (mockupId === 'street-poster') {
    const posterBg = isBrandTone ? softBgColor : '#FFFFFF';
    return (
      <StudioBackdrop lighting={lighting} variant={variant} analysis={analysis}>
        <div className="relative w-52 h-64 flex items-center justify-center">
          <div className="absolute bottom-1 w-40 h-6 bg-black/40 blur-xl rounded-full" />
          <div className="relative w-44 h-60 rounded-sm bg-slate-900 p-2.5 shadow-2xl border border-slate-700 overflow-hidden">
            {/* Glass Diagonal Glare */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent pointer-events-none z-20" />
            <div
              className="w-full h-full p-3.5 flex flex-col justify-between text-left relative"
              style={{ backgroundColor: posterBg, color: '#0F172A' }}
            >
              <div className="flex items-center justify-between">
                <BrandLogoRenderer
                  logoUrl={uploadedLogoUrl}
                  iconName={iconName}
                  brandName={brandName}
                  size="xs"
                  color={primaryColor}
                />
                <span className="text-[7px] font-mono text-slate-500">
                  {contact.location.split('·')[0]}
                </span>
              </div>

              <div className="my-auto space-y-1.5">
                <div
                  className="w-10 h-1 rounded-full"
                  style={{ backgroundColor: primaryColor }}
                />
                <div className="text-sm leading-tight" style={{ ...headingStyle, color: primaryColor }}>
                  {displayName}
                </div>
                <div className="text-[9px] font-semibold text-slate-800">
                  {featuredOffering.title}
                </div>
                <div className="text-[8px] text-slate-600 line-clamp-2" style={bodyStyle}>
                  {slogan}
                </div>
              </div>

              <div
                className="p-2 rounded flex items-center justify-between text-[8px] font-bold"
                style={{ backgroundColor: primaryColor, color: onPrimaryText }}
              >
                <span className="truncate">{contact.domain}</span>
                <span className="font-mono">{featuredOffering.priceFormatted}</span>
              </div>
            </div>
          </div>
        </div>
      </StudioBackdrop>
    );
  }

  if (mockupId === 'rollup-banner') {
    return (
      <StudioBackdrop lighting={lighting} variant={variant} analysis={analysis}>
        <div className="relative h-[88%] flex flex-col items-center justify-end">
          <div className="absolute bottom-1 w-40 h-5 bg-black/35 blur-lg rounded-full" />
          {/* Banner Top Bar */}
          <div className="w-32 h-1.5 bg-slate-400 rounded-t-sm" />
          {/* Vertical Canvas Sheet */}
          <div
            className="w-32 h-48 border-x border-slate-300 shadow-2xl p-3 flex flex-col justify-between text-center"
            style={{
              background: `linear-gradient(180deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
              color: onPrimaryText,
            }}
          >
            <div className="pt-2 flex flex-col items-center">
              <BrandLogoRenderer
                logoUrl={uploadedLogoUrl}
                iconName={iconName}
                brandName={brandName}
                size="sm"
                color={onPrimaryText}
              />
              <div className="mt-2 text-xs truncate max-w-full" style={headingStyle}>
                {displayName}
              </div>
            </div>

            <div className="bg-white/95 text-slate-900 rounded-md p-2 space-y-0.5 shadow-sm">
              <div className="text-[8px] font-bold truncate">{featuredOffering.title}</div>
              <div className="text-[7px] text-slate-600 line-clamp-2">{slogan}</div>
            </div>

            <div className="text-[7px] font-mono opacity-85 truncate">
              {contact.domain}
            </div>
          </div>
          {/* Brushed Aluminum Base */}
          <div className="w-36 h-3.5 rounded-sm bg-gradient-to-r from-slate-400 via-slate-200 to-slate-400 border border-slate-500 shadow-md" />
        </div>
      </StudioBackdrop>
    );
  }

  if (mockupId === 'digital-ad') {
    return (
      <StudioBackdrop lighting={lighting} variant={variant} analysis={analysis}>
        <div className="w-[86%] max-w-[420px] rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden text-left">
          <div className="px-3.5 py-2 border-b border-slate-100 flex items-center justify-between text-[8px] text-slate-500">
            <div className="flex items-center gap-1.5">
              <BrandLogoRenderer
                logoUrl={uploadedLogoUrl}
                iconName={iconName}
                brandName={brandName}
                size="xs"
                color={primaryColor}
              />
              <span className="font-bold text-slate-800">{brandName}</span>
            </div>
            <span>Patrocinado</span>
          </div>

          <div
            className="p-4 flex items-center justify-between gap-3"
            style={{ backgroundColor: primaryColor, color: onPrimaryText }}
          >
            <div className="space-y-1 min-w-0">
              <div className="text-xs sm:text-sm truncate" style={headingStyle}>
                {featuredOffering.title}
              </div>
              <p className="text-[8.5px] opacity-85 line-clamp-2" style={bodyStyle}>
                {slogan}
              </p>
            </div>
            <div
              className="px-3 py-1.5 rounded-lg font-extrabold text-[10px] font-mono shrink-0 shadow-sm"
              style={{ backgroundColor: accentColor, color: analysis.onAccentText }}
            >
              {featuredOffering.priceFormatted}
            </div>
          </div>

          <div className="px-3.5 py-2.5 bg-slate-50 flex items-center justify-between text-[8.5px]">
            <span className="text-slate-600 truncate">{contact.domain}</span>
            <span className="font-bold" style={{ color: primaryColor }}>
              Conhecer Oferta →
            </span>
          </div>
        </div>
      </StudioBackdrop>
    );
  }

  // =========================================================================
  // 6. ESPAÇOS COMERCIAIS
  // =========================================================================
  if (mockupId === 'storefront') {
    return (
      <div
        className="relative w-full h-full flex flex-col justify-end overflow-hidden"
        style={{
          background: isDarkStage
            ? 'linear-gradient(180deg, #0D1322 0%, #1B2336 100%)'
            : 'linear-gradient(180deg, #D9DEE7 0%, #C6CCD8 100%)',
        }}
      >
        <div className="w-[88%] max-w-[430px] mx-auto h-[84%] rounded-t-lg bg-[#F1F0EC] border-x border-t border-slate-400/60 shadow-2xl flex flex-col justify-between overflow-hidden">
          {/* Upper Fascia / Signboard */}
          <div
            className="h-14 px-5 flex items-center justify-center gap-2.5 border-b border-black/15"
            style={{ backgroundColor: primaryColor, color: onPrimaryText }}
          >
            <BrandLogoRenderer
              logoUrl={uploadedLogoUrl}
              iconName={iconName}
              brandName={brandName}
              size="sm"
              color={accentColor}
            />
            <span className="text-sm sm:text-base truncate" style={headingStyle}>
              {displayName}
            </span>
          </div>

          {/* Storefront Windows & Door */}
          <div className="flex-1 grid grid-cols-12 gap-2 p-3 bg-[#E5E3DD]">
            {/* Left Showcase Window */}
            <div className="col-span-8 rounded-xs bg-gradient-to-br from-[#1E293B] via-[#2D3D54] to-[#111827] border-2 border-slate-700 p-3 flex flex-col items-center justify-center text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
              <span className="text-xs text-white/95 font-bold truncate max-w-full" style={headingStyle}>
                {displayName}
              </span>
              <span className="text-[7px] text-white/75 mt-1 truncate max-w-full">
                {slogan}
              </span>
            </div>
            {/* Right Glass Door */}
            <div className="col-span-4 rounded-xs bg-gradient-to-b from-[#334155] to-[#1E293B] border-2 border-slate-700 flex items-center justify-center relative">
              <div className="w-1 h-8 rounded-full bg-slate-300 -translate-x-3" />
            </div>
          </div>

          {/* Sidewalk Base */}
          <div className="h-3 bg-slate-400 border-t border-slate-500" />
        </div>
      </div>
    );
  }

  if (mockupId === 'illuminated-sign') {
    return (
      <div className="relative w-full h-full bg-[#111520] flex items-center justify-center overflow-hidden p-4">
        {/* Architectural Vertical Wall Slats */}
        <div
          className="absolute inset-0 opacity-45 pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 22px)',
          }}
        />
        {/* Warm Brand Backlit Glow */}
        <div
          className="absolute w-64 h-36 rounded-full blur-3xl opacity-40"
          style={{ backgroundColor: accentColor }}
        />

        {/* Floating Acrylic Plaque with 4 Stainless Standoffs */}
        <div
          className="relative w-[78%] max-w-[330px] aspect-[16/9] rounded-xl bg-white/[0.06] backdrop-blur-md border border-white/25 p-5 flex flex-col items-center justify-center text-center z-10"
          style={{
            boxShadow: `0 25px 50px -12px rgba(0,0,0,0.85), 0 0 36px ${hexWithAlpha(
              primaryColor,
              0.45
            )}, inset 0 1px 1px rgba(255,255,255,0.35)`,
          }}
        >
          <span className="absolute top-2.5 left-2.5 w-2.5 h-2.5 rounded-full bg-slate-300 border border-white/70 shadow-xs" />
          <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 rounded-full bg-slate-300 border border-white/70 shadow-xs" />
          <span className="absolute bottom-2.5 left-2.5 w-2.5 h-2.5 rounded-full bg-slate-300 border border-white/70 shadow-xs" />
          <span className="absolute bottom-2.5 right-2.5 w-2.5 h-2.5 rounded-full bg-slate-300 border border-white/70 shadow-xs" />

          <BrandLogoRenderer
            logoUrl={uploadedLogoUrl}
            iconName={iconName}
            brandName={brandName}
            size="md"
            color="#FFFFFF"
          />
          <div className="mt-2 text-base text-white truncate max-w-full" style={headingStyle}>
            {displayName}
          </div>
          <div className="mt-0.5 text-[8px] text-slate-300 truncate max-w-[200px]" style={bodyStyle}>
            {slogan}
          </div>
        </div>
      </div>
    );
  }

  if (mockupId === 'interior-wall') {
    const wallBg = isDarkStage ? '#1E2430' : '#EAE6DF';
    const deskColor = isBrandTone ? primaryColor : '#C7A987';
    return (
      <div
        className="relative w-full h-full flex flex-col justify-between overflow-hidden p-5 pb-0"
        style={{ backgroundColor: wallBg }}
      >
        {/* Top Recessed Light Glow */}
        <div className="mx-auto w-56 h-8 bg-white/30 blur-xl rounded-full -mt-4" />

        {/* Wall Feature Brand Emblem */}
        <div className="my-auto flex flex-col items-center text-center z-10">
          <BrandLogoRenderer
            logoUrl={uploadedLogoUrl}
            iconName={iconName}
            brandName={brandName}
            size="md"
            color={isDarkStage ? '#FFFFFF' : primaryColor}
          />
          <div
            className="mt-1.5 text-base truncate max-w-[260px]"
            style={{
              ...headingStyle,
              color: isDarkStage ? '#FFFFFF' : '#0F172A',
            }}
          >
            {displayName}
          </div>
        </div>

        {/* Architectural Reception Counter */}
        <div
          className="w-[84%] mx-auto h-16 rounded-t-md border-t-4 border-white/60 shadow-2xl flex items-center justify-center"
          style={{ backgroundColor: deskColor }}
        >
          <span
            className="text-[8px] font-mono tracking-widest opacity-80"
            style={{ color: deskColor === primaryColor ? onPrimaryText : '#1E293B' }}
          >
            RECEPÇÃO · {contact.location.toUpperCase()}
          </span>
        </div>
      </div>
    );
  }

  // window-decal (Sinalética & Placa de Entrada)
  const plaqueBg = isBrandTone ? primaryColor : '#FFFFFF';
  const plaqueText = plaqueBg === primaryColor ? onPrimaryText : '#0F172A';
  return (
    <StudioBackdrop lighting={lighting} variant={variant} analysis={analysis}>
      <div className="relative w-64 h-44 flex items-center justify-center">
        <div className="absolute bottom-1 w-48 h-6 bg-black/35 blur-xl rounded-full" />
        <div
          className="w-60 h-40 rounded-lg border p-4 flex flex-col justify-between shadow-2xl"
          style={{
            backgroundColor: plaqueBg,
            color: plaqueText,
            borderColor: hexWithAlpha(primaryColor, 0.35),
          }}
        >
          <div className="flex items-center justify-between">
            <BrandLogoRenderer
              logoUrl={uploadedLogoUrl}
              iconName={iconName}
              brandName={brandName}
              size="xs"
              color={plaqueBg === primaryColor ? accentColor : primaryColor}
            />
            <span className="text-[7px] font-mono opacity-70">BEM-VINDO</span>
          </div>
          <div className="text-left">
            <div className="text-sm truncate" style={headingStyle}>
              {displayName}
            </div>
            <div className="text-[7.5px] opacity-80 truncate">{slogan}</div>
          </div>
          <div className="pt-2 border-t border-current/15 flex items-center justify-between text-[7.5px] font-mono">
            <span>Seg – Sáb · 09:00–19:00</span>
            <span>{contact.phone}</span>
          </div>
        </div>
      </div>
    </StudioBackdrop>
  );
};
