import {
  Heart,
  Truck,
 Award,
} from "lucide-react";

export const getBadgeIcon = (label: string) => {
  switch (label) {
    case "Favourite":
      return Heart;

    case "Highest Rated":
      return Award;

    default:
      return Truck;
  }
};