
export default function manifest() {
  return {
    name: "Sunny Decorators",
    short_name: "Sunny Decorators",
    description:
      "Sunny Decorators provides professional wedding decoration, catering, stage decoration, lighting, and event management services in Islamabad and Rawalpindi, Pakistan.",

    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#b89240",

    orientation: "portrait",

    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
