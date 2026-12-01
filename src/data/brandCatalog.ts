import React from 'react';
import {
  Briefcase,
  Circle,
  Feather,
  Gem,
  Globe,
  Leaf,
  Recycle,
  Shirt,
  Smile,
  Sparkles,
  Sprout,
  Zap,
} from 'lucide-react';
import { BrandStyle, ColorPresetId } from '../types';

export const MAIN_COLOR_PRESETS: ColorPresetId[] = [
  'natureza',
  'moderna',
  'elegante',
  'quente',
  'pastel',
  'vibrante',
];

export const STYLE_OPTIONS: {
  style: BrandStyle;
  icon: React.FC<{ className?: string }>;
  tag: string;
  fontBadge: string;
}[] = [
  { style: 'Moderno', icon: Sparkles, tag: 'Limpo & Atual', fontBadge: 'Sans Bold' },
  { style: 'Minimalista', icon: Circle, tag: 'Puro & Espaçado', fontBadge: 'Light Spaced' },
  { style: 'Elegante', icon: Gem, tag: 'Nobre & Ouro', fontBadge: 'Serif Italic' },
  { style: 'Jovem', icon: Zap, tag: 'Neo-Pop & Bordas', fontBadge: 'Black 900' },
  { style: 'Profissional', icon: Briefcase, tag: 'Corporativo & Rigor', fontBadge: 'Corporate' },
  { style: 'Divertido', icon: Smile, tag: 'Lúdico & Bubbly', fontBadge: 'ExtraBold' },
];

export const QUICK_ICONS = [
  { name: 'Leaf', label: 'Folha', icon: Leaf },
  { name: 'Sprout', label: 'Rebento', icon: Sprout },
  { name: 'Feather', label: 'Pena', icon: Feather },
  { name: 'Shirt', label: 'Vestuário', icon: Shirt },
  { name: 'Recycle', label: 'Reciclagem', icon: Recycle },
  { name: 'Globe', label: 'Globo', icon: Globe },
];

export const ALL_ICONS_CATALOG = [
  { name: 'Leaf', label: 'Folha' },
  { name: 'Sprout', label: 'Planta' },
  { name: 'Feather', label: 'Pena' },
  { name: 'Shirt', label: 'Vestuário' },
  { name: 'Recycle', label: 'Reciclagem' },
  { name: 'Globe', label: 'Globo' },
  { name: 'ShoppingBag', label: 'Saco de Compras' },
  { name: 'Store', label: 'Loja' },
  { name: 'Sparkles', label: 'Brilho' },
  { name: 'Gem', label: 'Diamante' },
  { name: 'Zap', label: 'Energia' },
  { name: 'Coffee', label: 'Café' },
  { name: 'Utensils', label: 'Restaurante' },
  { name: 'Laptop', label: 'Tecnologia' },
  { name: 'Smartphone', label: 'Mobile' },
  { name: 'Heart', label: 'Coração' },
  { name: 'Award', label: 'Prémio' },
  { name: 'Shield', label: 'Segurança' },
  { name: 'Rocket', label: 'Lançamento' },
  { name: 'Smile', label: 'Simpatia' },
  { name: 'Package', label: 'Encomenda' },
  { name: 'Sun', label: 'Sol' },
  { name: 'Compass', label: 'Bússola' },
  { name: 'Flame', label: 'Fogo' },
];
