/*
  deck-layers.js — <deck-layers> for sections/deck-layers.liquid: draws dashed straight SVG leader lines from each image
  hotspot ([data-spot="n"]) to its list number ([data-layer="n"] [data-num]), plus a light spine through the numbers,
  on desktop (min-width 750px), as on a-diy.com. Redraws on resize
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
      // Light spine through the number discs (first to last), drawn first so the leaders sit on top.
      const nums = this.querySelectorAll('[data-layer] [data-num]');
      if (nums.length > 1 && this.querySelector('[data-spot]')) {
        const f = nums[0].getBoundingClientRect();
        const l = nums[nums.length - 1].getBoundingClientRect();
        const x = f.left + f.width / 2 - box.left;
        const y1 = f.top + f.height / 2 - box.top;
        const y2 = l.top + l.height / 2 - box.top;
        const spine = document.createElementNS(ns, 'path');
        spine.setAttribute('class', 'deck-layers__spine');
        spine.setAttribute('d', `M${x} ${y1} Q${x + 20} ${(y1 + y2) / 2} ${x} ${y2}`);
        this.svg.appendChild(spine);
      }
      // One dashed straight leader from each hotspot to the left edge of its number (a-diy.com sdp-five-layers).
      this.querySelectorAll('[data-spot]').forEach((spot) => {
        const num = this.querySelector(`[data-layer="${spot.dataset.spot}"] [data-num]`);
        if (!num) return;
        const a = spot.getBoundingClientRect();
        const b = num.getBoundingClientRect();
        const line = document.createElementNS(ns, 'path');
        const x1 = a.left + a.width / 2 - box.left;
        const y1 = a.top + a.height / 2 - box.top;
        const x2 = b.left - box.left - 4;
        const y2 = b.top + b.height / 2 - box.top;
        line.setAttribute('d', `M${x1} ${y1} L${x2} ${y2}`);
        this.svg.appendChild(line);
      });
    }
  }
  customElements.define('deck-layers', DeckLayers);
}
