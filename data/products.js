// Product catalog for the Applications tab.
//
// Applications and games appear as cards in the Applications tab;
// extensions appear in the Extensions tab.
//   id          Unique identifier
//   name        Display name
//   type        "application", "game", or "extension"
//   description One to two professional sentences
//   platforms   Any of "windows", "linux", "android", "apple"
//               (extensions use "firefox", "chrome")
//   image       Optional path to a square thumbnail (e.g. "images/my-app.png")
//   links       Optional { learnMore, store, download, source } URLs
//
// Example:
//   {
//     id: "example-app",
//     name: "Example App",
//     type: "application",
//     description: "A short, professional description of the product.",
//     platforms: ["windows", "linux"],
//     image: "",
//     links: { learnMore: "", store: "", download: "" }
//   },

window.PRODUCTS = [
  {
    id: "test-bed",
    name: "Test Bed",
    type: "application",
    description: "View and control multiple Android phones over Wi-Fi from your PC, wirelessly install software, use a phone as an extra monitor, and remotely control other PCs.",
    platforms: ["windows", "linux", "android"],
    image: "images/test-bed.svg",
    links: { source: "https://github.com/PocketStudiosLLC/Test-Bed" }
  },
  {
    id: "dimsplay",
    name: "Dimsplay",
    type: "application",
    description: "Dims your screen below the system's minimum brightness with a translucent overlay, for comfortable viewing in the dark.",
    platforms: ["android"],
    image: "images/dimsplay.svg",
    links: { source: "https://github.com/PocketStudiosLLC/Dimsplay" }
  },
  {
    id: "3d-stacker",
    name: "3D Stacker",
    type: "game",
    description: "An endless 3D stacking game. Move, rotate, and tip each piece into place to build the tallest tower you can.",
    platforms: ["android"],
    image: "images/3d-stacker.svg",
    links: { source: "https://github.com/PocketStudiosLLC/3D-Stacker" }
  },
  {
    id: "recolor-firefox",
    name: "Recolor for Firefox",
    type: "extension",
    description: "Adds transparency and a customizable background to YouTube and other sites.",
    platforms: ["firefox"],
    image: "images/recolor.svg",
    links: { source: "https://github.com/PocketStudiosLLC/Firefox-Recolor" }
  },
  {
    id: "recolor-chrome",
    name: "Recolor for Chrome",
    type: "extension",
    description: "Adds transparency and a customizable background to your browsing experience.",
    platforms: ["chrome"],
    image: "images/recolor.svg",
    links: { source: "https://github.com/PocketStudiosLLC/Recolor-for-Chrome" }
  }
];
