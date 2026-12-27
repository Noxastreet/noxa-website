import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NOXA — Car & Moto",
    short_name: "NOXA",
    description:
      "Find car and motorcycle meets, see your crew on the map and download NOXA for iPhone.",
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#050505",
    icons: [
      {
        src: "/icon.png",
        sizes: "300x300",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
