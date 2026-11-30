import {
  Bike,
  Dumbbell,
  PawPrint,
  Sailboat,
  Sparkles,
  SquareParking,
  Umbrella,
  Utensils,
  WavesLadder,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import type { Amenity } from "@/data/hotels";

export const amenityIcons: Record<Amenity, LucideIcon> = {
  pool: WavesLadder,
  spa: Sparkles,
  restaurant: Utensils,
  beach: Umbrella,
  wifi: Wifi,
  parking: SquareParking,
  gym: Dumbbell,
  bike: Bike,
  pets: PawPrint,
  boat: Sailboat,
};

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
