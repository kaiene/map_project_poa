// Adiciona sources
export function addSources(map, sources) {
  Object.entries(sources).forEach(([id, config]) => {
    if (!map.getSource(id)) map.addSource(id, config);
  });
}

// Adiciona layers
export function addLayers(map, layers) {
  layers.forEach(layer => {
    if (!map.getLayer(layer.id)) map.addLayer(layer);
  });
}

// LayerSwitcher Control
export class LayerSwitcherControl {
  constructor({ basemaps, initialBasemap, expandDirection = "right" }) {
    this._basemaps = basemaps;
    this._initialBasemap = initialBasemap;
    this._container = document.createElement("div");
    this._container.classList.add("maplibregl-ctrl","maplibregl-ctrl-basemaps","closed");

    switch (expandDirection) {
      case "top": this._container.classList.add("reverse"); break;
      case "down": this._container.classList.add("column"); break;
      case "left": this._container.classList.add("reverse"); break;
      case "right": this._container.classList.add("row"); break;
    }

    this._container.addEventListener("mouseenter", () => this._container.classList.remove("closed"));
    this._container.addEventListener("mouseleave", () => this._container.classList.add("closed"));
  }

  onAdd(map) {
    this._map = map;
    Object.keys(this._basemaps).forEach(id => {
      const imgEl = document.createElement("img");
      imgEl.src = this._basemaps[id].img;
      imgEl.classList.add("basemap");
      imgEl.dataset.id = id;

      imgEl.addEventListener("click", () => {
        const active = this._container.querySelector(".active");
        active && active.classList.remove("active");
        imgEl.classList.add("active");
        map.setStyle(`https://api.maptiler.com/maps/${id}/style.json?key=8ZQ7SwSLOQuAOOxufV3R`);
      });

      if (this._initialBasemap === id) imgEl.classList.add("active");
      this._container.appendChild(imgEl);
    });

    return this._container;
  }

  onRemove() {
    this._container.parentNode?.removeChild(this._container);
    delete this._map;
  }
}