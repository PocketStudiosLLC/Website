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
//               (extensions on both browsers can use sourceFirefox and
//               sourceChrome instead of source)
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
    id: "recolor",
    name: "Recolor",
    type: "extension",
    description: "Adds transparency and a customizable background to YouTube and other sites.",
    platforms: ["firefox", "chrome"],
    image: "images/recolor.svg",
    links: {
      sourceFirefox: "https://github.com/PocketStudiosLLC/Firefox-Recolor",
      sourceChrome: "https://github.com/PocketStudiosLLC/Recolor-for-Chrome"
    }
  },
  {
    id: "time-manager",
    name: "Time Manager",
    type: "extension",
    description: "See how much time you spend on each site, set daily limits, and finish the video or song you're on when time runs out.",
    platforms: ["firefox"],
    image: "images/time-manager.svg",
    links: { source: "https://github.com/PocketStudiosLLC/Time-Manager" }
  }
];
