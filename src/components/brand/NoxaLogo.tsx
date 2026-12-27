import Image from "next/image";

type NoxaLogoProps = {
  className?: string;
};

export function NoxaLogo({ className }: NoxaLogoProps) {
  return (
    <Image
      alt=""
      aria-hidden="true"
      className={className}
      draggable={false}
      height={46}
      src="/brand/noxa-maps-logo.png"
      overrideSrc="/brand/noxa-maps-logo.png"
      width={180}
    />
  );
}
