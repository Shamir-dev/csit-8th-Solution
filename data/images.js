// One entry per concept. Leave src empty until you paste a direct image URL
// (for Wikimedia Commons: open the file page, click the image, copy "Original file" address).
// match = lowercase keywords; any question containing one of them shows the image automatically,
// so repeated questions across years share it.
// credit = author + licence, link = the file page.
export const images = {
  rasterVector: { match: ["raster and vector", "raster vs vector", "raster data model"], alt: "Raster and vector data models", src: "/images/raster-vector.svg", credit: "Original diagram", link: "" },
  projection:   { match: ["projection"], alt: "Map projection families", src: "/images/projection.svg", credit: "Original diagram", link: "" },
  remoteSensing:{ match: ["remote sensing", "electronic magnetic", "active and passive"], alt: "Remote sensing process", src: "/images/remote-sensing.svg", credit: "Original diagram", link: "" },
  gps:          { match: ["gps", "gnss"], alt: "How GPS works", src: "/images/gps.svg", credit: "Original diagram", link: "" },
  overlay:      { match: ["overlay", "intersect and clip"], alt: "Vector overlay operations", src: "/images/overlay.svg", credit: "Original diagram", link: "" },
  topology:     { match: ["topolog", "spaghetti"], alt: "Vector topology", src: "", credit: "", link: "" },
  serviceModels:{ match: ["paas", "service models", "iaas"], alt: "Cloud service models", src: "/images/service-models.svg", credit: "Original diagram", link: "" },
  hypervisor:   { match: ["hypervisor"], alt: "Type 1 and Type 2 hypervisors", src: "/images/hypervisor.svg", credit: "Original diagram", link: "" },
  mapReduce:    { match: ["map-reduce", "mapreduce", "map reduce"], alt: "MapReduce flow", src: "/images/mapreduce.svg", credit: "Original diagram", link: "" },
  cap:          { match: ["cap theorem"], alt: "CAP theorem", src: "/images/cap.svg", credit: "Original diagram", link: "" },
  dssFramework: { match: ["dss framework"], alt: "DSS framework: data, model, dialog and knowledge components", src: "/images/dss-framework.svg", credit: "Original diagram", link: "" },
  esArchitecture:{ match: ["architecture of expert system"], alt: "Expert system architecture: knowledge base and inference engine", src: "/images/expert-system.svg", credit: "Original diagram", link: "" },
  fuzzyInference:{ match: ["fuzzy inference", "fuzzy reasoning process"], alt: "Fuzzy inference process: fuzzify, rules, aggregate, defuzzify", src: "/images/fuzzy-inference.svg", credit: "Original diagram", link: "" },
};

export const imagesFor = (text) => {
  const t = text.toLowerCase();
  return Object.values(images).filter((i) => i.src && i.match.some((k) => t.includes(k)));
};
