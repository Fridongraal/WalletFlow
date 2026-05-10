import {
  Bike,
  Coffee,
  Dumbbell,
  Gamepad2,
  Monitor,
  Plane,
  Repeat,
  Shield,
  Train,
  Utensils,
  Wallet
} from "lucide-react";

export const iconMap = {
  Bike,
  Coffee,
  Dumbbell,
  Gamepad2,
  Monitor,
  Plane,
  Repeat,
  Shield,
  Train,
  Utensils,
  Wallet
};

export type IconName = keyof typeof iconMap;

export function getIcon(name: string) {
  return iconMap[name as IconName] ?? Wallet;
}
