import { sources } from "./sources.js";
import { layers } from "./layers.js";
import { BaseMaps, initialBasemap } from "./basemaps.js";
import { addSources, addLayers, LayerSwitcherControl } from "./layerManager.js";


const map = new maplibregl.Map({
  container: "map",
  style: `https://api.maptiler.com/maps/${initialBasemap}/style.json?key=8ZQ7SwSLOQuAOOxufV3R`,
  center: [-51.17714195023965, -30.06817274132254],
  zoom: 8
});


map.on("load", () => {
  addSources(map, sources);
  addLayers(map, layers);
});


map.addControl(new LayerSwitcherControl({ basemaps: BaseMaps, initialBasemap }), "bottom-left");