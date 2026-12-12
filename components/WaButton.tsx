"use client";

import CtaButton from "@/components/CtaButton";
import { trackWhatsAppClick } from "@/lib/gtag";

type Props = {
  message: string;
  trackLabel: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
  className?: string;
};

export default function WaButton({ message, trackLabel, ...props }: Props) {
  return (
    <CtaButton
      href={`https://wa.me/6283870880997?text=${encodeURIComponent(message)}`}
      onClick={() => trackWhatsAppClick(trackLabel)}
      {...props}
    />
  );
}
