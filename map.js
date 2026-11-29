/* Banner map: OpenFreeMap tiles + MapLibre GL. No API key. */
(function () {
  "use strict";

  const CENTER = [72.845367, 19.102512]; // Vile Parle, Mumbai: [lng, lat]
  const ZOOM = 13.5;

  const root = document.documentElement;
  const clock = document.getElementById("map-time");
  const canvas = document.getElementById("map");

  if (clock) {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    const tick = function () {
      clock.textContent = formatter.format(new Date()) + " IST";
    };
    tick();
    setInterval(tick, 1000);
  }

  if (!canvas || !window.maplibregl) return;

  function styleUrl() {
    const name = root.dataset.theme === "light" ? "liberty" : "dark";
    return "https://tiles.openfreemap.org/styles/" + name;
  }

  let map;
  try {
    map = new maplibregl.Map({
      container: canvas,
      style: styleUrl(),
      center: CENTER,
      zoom: 9, // starting view; lower = further out
      cooperativeGestures: true, // Ctrl/⌘ + scroll to zoom; two fingers to pan on touch
      attributionControl: false, // credit is in the HTML
    });
  } catch (error) {
    console.warn("Map unavailable:", error); // e.g. no WebGL
    return;
  }

  const dot = document.createElement("div");
  dot.className = "map-marker";
  new maplibregl.Marker({ element: dot }).setLngLat(CENTER).addTo(map);
  const banner = canvas.closest(".banner");

  map.on("movestart", function () { banner.classList.add("is-moving"); });
  map.on("moveend", function () { banner.classList.remove("is-moving"); });

    map.once("load", function () {
    map.easeTo({ zoom: ZOOM, duration: 3500, delay: 400 }); // times in ms
  });
  // Follow the site's light/dark toggle.
  new MutationObserver(function () {
    map.setStyle(styleUrl());
  }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
})();
