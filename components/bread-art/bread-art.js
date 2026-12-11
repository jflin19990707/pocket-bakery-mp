const renderer = require('../../utils/renderer');
const { getBreadById } = require('../../data/breads');

Component({
  properties: {
    mode: {
      type: String,
      value: 'bread' // 'bread' | 'fail' | 'badge'
    },
    breadId: {
      type: String,
      value: 'shio-pan'
    },
    failureArtType: {
      type: String,
      value: 'burnt'
    },
    unlocked: {
      type: Boolean,
      value: true
    },
    steam: {
      type: Boolean,
      value: false
    },
    animate: {
      type: Boolean,
      value: false
    },
    width: {
      type: Number,
      value: 200
    },
    height: {
      type: Number,
      value: 160
    }
  },

  observers: {
    'mode, breadId, failureArtType, unlocked, steam': function () {
      if (this._ctx) {
        this.renderFrame(0);
      }
    }
  },

  lifetimes: {
    ready() {
      this.initCanvas();
    },
    detached() {
      this.stopLoop();
    }
  },

  methods: {
    initCanvas() {
      const query = this.createSelectorQuery();
      query
        .select('#artCanvas')
        .fields({ node: true, size: true })
        .exec((res) => {
          if (!res || !res[0] || !res[0].node) return;
          const canvas = res[0].node;
          const width = res[0].width || 120;
          const height = res[0].height || 100;
          const dpr = (wx.getWindowInfo ? wx.getWindowInfo().pixelRatio : wx.getSystemInfoSync().pixelRatio) || 2;
          canvas.width = Math.round(width * dpr);
          canvas.height = Math.round(height * dpr);
          const ctx = canvas.getContext('2d');
          ctx.scale(dpr, dpr);

          this._canvas = canvas;
          this._ctx = ctx;
          this._w = width;
          this._h = height;
          this._start = Date.now();

          if (this.data.animate) {
            this.startLoop();
          } else {
            this.renderFrame(0);
          }
        });
    },

    startLoop() {
      this.stopLoop();
      const tick = () => {
        if (!this._canvas || !this._ctx) return;
        const t = (Date.now() - this._start) / 1000;
        this.renderFrame(t);
        this._raf = this._canvas.requestAnimationFrame(tick);
      };
      this._raf = this._canvas.requestAnimationFrame(tick);
    },

    stopLoop() {
      if (this._raf && this._canvas && this._canvas.cancelAnimationFrame) {
        this._canvas.cancelAnimationFrame(this._raf);
      }
      this._raf = null;
    },

    renderFrame(t) {
      const ctx = this._ctx;
      const w = this._w;
      const h = this._h;
      if (!ctx) return;

      ctx.clearRect(0, 0, w, h);
      const { mode, breadId, failureArtType, unlocked, steam } = this.data;
      const bread = getBreadById(breadId);

      if (mode === 'badge') {
        const radius = Math.min(w, h) * 0.34;
        renderer.drawBadge(ctx, w / 2, h * 0.44, radius, bread, unlocked, t);
      } else if (mode === 'fail') {
        const scale = Math.min(w / 150, h / 120);
        renderer.drawFailedBread(ctx, w / 2, h * 0.54, scale, breadId, failureArtType, t);
      } else {
        const scale = Math.min(w / 145, h / 115);
        renderer.drawBreadIcon(ctx, w / 2, h * 0.56, scale, breadId, {
          brownness: 1,
          cuteFace: true,
          faceMood: 'happy',
          steam,
          t
        });
      }
    }
  }
});
