import { useEffect, useRef, type CSSProperties } from 'react';

const SRC_W = 1280;
const SRC_H = 720;
const CODE_X = 640;
// Exact tight crop matching the dark silhouette bounds (457..1173 x 10..719)
const CROP_X = 448;
const CROP_W = 738;
const TOP_PAD = 12;
const OUT_H = SRC_H + TOP_PAD;
const SCROLL_SPEED = 28; // px/sec — ONLY the code scrolls smoothly upward

/**
 * Static woman silhouette with ONLY the programming code smoothly scrolling inside.
 * Near-white studio pixels are normalized to exact #fafafa so zero box edge appears.
 */
interface ScrollCodeHeroCanvasProps {
  className?: string;
  style?: CSSProperties;
}

export function ScrollCodeHeroCanvas({ className = '', style }: ScrollCodeHeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = SRC_W;
    maskCanvas.height = SRC_H;
    const maskCtx = maskCanvas.getContext('2d');

    const codeCanvas = document.createElement('canvas');
    codeCanvas.width = SRC_W;
    codeCanvas.height = SRC_H;
    const codeCtx = codeCanvas.getContext('2d');

    const cleanSilCanvas = document.createElement('canvas');
    cleanSilCanvas.width = SRC_W;
    cleanSilCanvas.height = SRC_H;
    const cleanSilCtx = cleanSilCanvas.getContext('2d', { alpha: false });

    const compCanvas = document.createElement('canvas');
    compCanvas.width = SRC_W;
    compCanvas.height = SRC_H;
    const compCtx = compCanvas.getContext('2d', { alpha: false });

    if (!maskCtx || !codeCtx || !cleanSilCtx || !compCtx) return;

    const silImg = new Image();
    const codeImg = new Image();

    let loaded = 0;
    let tileH = 765;
    let scrollY = 0;
    let lastTime = 0;
    let rafId = 0;
    let cancelled = false;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function prepareSilhouetteAndMask() {
      if (!maskCtx || !cleanSilCtx) return;
      cleanSilCtx.drawImage(silImg, 0, 0, SRC_W, SRC_H);
      const silData = cleanSilCtx.getImageData(0, 0, SRC_W, SRC_H);
      const s = silData.data;

      const maskData = maskCtx.createImageData(SRC_W, SRC_H);
      const m = maskData.data;

      for (let i = 0; i < s.length; i += 4) {
        const lum = (s[i] + s[i + 1] + s[i + 2]) / (3 * 255);

        // Normalize studio background directly to exact page #fafafa (250, 250, 250)
        if (lum >= 0.84) {
          s[i] = 250;
          s[i + 1] = 250;
          s[i + 2] = 250;
        } else if (lum > 0.72) {
          const lift = (lum - 0.72) / (0.84 - 0.72);
          s[i] = Math.round(s[i] + (250 - s[i]) * lift);
          s[i + 1] = Math.round(s[i + 1] + (250 - s[i + 1]) * lift);
          s[i + 2] = Math.round(s[i + 2] + (250 - s[i + 2]) * lift);
        }

        const t = Math.max(0, Math.min(1, (0.45 - lum) / (0.45 - 0.14)));
        const alpha = t * t * (3 - 2 * t);
        m[i] = 255;
        m[i + 1] = 255;
        m[i + 2] = 255;
        m[i + 3] = Math.round(alpha * 255);
      }

      cleanSilCtx.putImageData(silData, 0, 0);
      maskCtx.putImageData(maskData, 0, 0);
    }

    function drawFrame() {
      if (!ctx || !codeCtx || !compCtx || !cleanSilCtx) return;
      codeCtx.globalCompositeOperation = 'source-over';
      codeCtx.clearRect(0, 0, SRC_W, SRC_H);

      const y0 = -scrollY;
      codeCtx.drawImage(codeImg, CODE_X, y0);
      if (y0 + tileH < SRC_H) {
        codeCtx.drawImage(codeImg, CODE_X, y0 + tileH);
      }

      codeCtx.globalCompositeOperation = 'destination-in';
      codeCtx.drawImage(maskCanvas, 0, 0);

      compCtx.globalCompositeOperation = 'source-over';
      compCtx.drawImage(cleanSilCanvas, 0, 0, SRC_W, SRC_H);
      compCtx.globalCompositeOperation = 'screen';
      compCtx.drawImage(codeCanvas, 0, 0);

      ctx.fillStyle = '#fafafa';
      ctx.fillRect(0, 0, CROP_W, OUT_H);
      ctx.drawImage(compCanvas, CROP_X, 0, CROP_W, SRC_H, 0, TOP_PAD, CROP_W, SRC_H);
    }

    function render(now: number) {
      if (cancelled) return;
      if (!lastTime) lastTime = now;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!prefersReducedMotion) {
        scrollY = (scrollY + SCROLL_SPEED * dt) % tileH;
      }

      drawFrame();

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    }

    function onAssetLoad() {
      loaded += 1;
      if (loaded === 2 && !cancelled) {
        tileH = codeImg.naturalHeight || 765;
        prepareSilhouetteAndMask();
        drawFrame();
        if (!prefersReducedMotion) {
          rafId = requestAnimationFrame(render);
        }
      }
    }

    silImg.onload = onAssetLoad;
    codeImg.onload = onAssetLoad;
    silImg.src = `${import.meta.env.BASE_URL}assets/silhouette.webp`;
    codeImg.src = `${import.meta.env.BASE_URL}assets/code-tile.webp`;

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={CROP_W}
      height={OUT_H}
      aria-label="Static silhouette with smoothly scrolling programming code inside"
      role="img"
      style={style}
      className={className}
    />
  );
}
