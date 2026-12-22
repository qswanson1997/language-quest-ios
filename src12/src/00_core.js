
'use strict';
const FONT='"LQ Sans","Noto Sans","Segoe UI",system-ui,-apple-system,"Helvetica Neue","DejaVu Sans",Arial,sans-serif';
/* older phones (iOS Safari before 16): rounded rectangles on a canvas */
(function () {
  try {
    const P = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype; if (!P || P.roundRect) return;
    P.roundRect = function (x, y, w, h, r) {
      if (w < 0) { x += w; w = -w; } if (h < 0) { y += h; h = -h; }
      r = Array.isArray(r) ? +r[0] : typeof r === 'object' && r ? +r.x : +r; r = Math.max(0, Math.min(r || 0, w / 2, h / 2));
      this.moveTo(x + r, y); this.lineTo(x + w - r, y); this.arcTo(x + w, y, x + w, y + r, r); this.lineTo(x + w, y + h - r); this.arcTo(x + w, y + h, x + w - r, y + h, r);
      this.lineTo(x + r, y + h); this.arcTo(x, y + h, x, y + h - r, r); this.lineTo(x, y + r); this.arcTo(x, y, x + r, y, r); this.closePath();
    };
  } catch (e) { }
})();
