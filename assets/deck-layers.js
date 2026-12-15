/*
  deck-layers.js — <deck-layers> for sections/deck-layers.liquid: draws SVG leader lines from each image hotspot
  ([data-spot="n"]) to its list number ([data-layer="n"] [data-num]) on desktop (min-width 750px). Redraws on resize
  and when the image loads. Phones: no lines (numbered dots only). No animation, so nothing to reduce.
*/
if (!customElements.get('deck-layers')) {
  class DeckLayers extends HTMLElement {
    connectedCallback() {
      this.grid = this.querySelector('[data-grid]');
      this.svg = this.querySelector('[data-lines]');
      if (!this.grid || !this.svg) return;
      this.mq = window.matchMedia('(min-width: 750px)');
      this.draw = this.draw.bind(this);
      this.observer = new ResizeObserver(this.draw);
      this.observer.observe(this.grid);
      this.querySelectorAll('img').forEach((img) => img.addEventListener('load', this.draw));
      this.draw();
    }

    disconnectedCallback() {
      this.observer?.disconnect();
    }

    draw() {
      const ns = 'http://www.w3.org/2000/svg';
      this.svg.replaceChildren();
      if (!this.mq.matches) return;
      const box = this.grid.getBoundingClientRect();
      this.svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
      this.querySelectorAll('[data-spot]').forEach((spot) => {
        const num = this.querySelector(`[data-layer="${spot.dataset.spot}"] [data-num]`);
        if (!num) return;
        const a = spot.getBoundingClientRect();
        const b = num.getBoundingClientRect();
        const line = document.createElementNS(ns, 'path');
        const x1 = a.left + a.width / 2 - box.left;
        const y1 = a.top + a.height / 2 - box.top;
        const x2 = b.left - box.left - 8;
        const y2 = b.top + b.height / 2 - box.top;
        const mid = x1 + (x2 - x1) * 0.55;
        line.setAttribute('d', `M${x1} ${y1} L${mid} ${y1} L${mid} ${y2} L${x2} ${y2}`);
        this.svg.appendChild(line);
      });
    }
  }
  customElements.define('deck-layers', DeckLayers);
}
