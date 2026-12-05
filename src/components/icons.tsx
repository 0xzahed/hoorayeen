// Icons come from Lucide (lucide-react). Lucide ships no brand logos,
// so Facebook and Instagram stay as small custom SVGs below.
import type { SVGProps } from "react";
export {
  Check as CheckIcon,
  MapPin as MapPinIcon,
  Menu as MenuIcon,
  MessageCircle as MessengerIcon,
  Sparkle as StarIcon,
  X as CloseIcon,
} from "lucide-react";

type IconProps = SVGProps<SVGSVGElement>;

export function FacebookIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M14.5 8.5V7c0-.8.4-1.2 1.3-1.2H17V3.1c-.4 0-.9-.1-1.6-.1-2.3 0-3.8 1.4-3.8 3.9v1.6H9v2.9h2.6V21h3.2v-9.6H17l.4-2.9h-2.9Z" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}
