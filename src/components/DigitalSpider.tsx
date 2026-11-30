import { useEffect, useRef } from "react";

type Point = { x: number; y: number };

const ELECTRIC_BLUE = "#2F80FF";
const CYBER_BLUE = "#4BA3FF";
const ICE_BLUE = "#B9DDFF";

function drawNode(ctx: CanvasRenderingContext2D, point: Point, radius: number, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.shadowColor = CYBER_BLUE;
  ctx.shadowBlur = radius * 4;
  ctx.fillStyle = ICE_BLUE;
  ctx.beginPath();
  ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = ELECTRIC_BLUE;
  ctx.lineWidth = Math.max(0.7, radius * 0.45);
  ctx.stroke();
  ctx.restore();
}

function drawSegment(ctx: CanvasRenderingContext2D, from: Point, to: Point, scale: number, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "rgba(75, 163, 255, 0.24)";
  ctx.lineWidth = 5.5 * scale;
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(to.x, to.y);
  ctx.stroke();
  ctx.strokeStyle = CYBER_BLUE;
  ctx.lineWidth = Math.max(1, 1.35 * scale);
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(to.x, to.y);
  ctx.stroke();
  ctx.restore();
}

function drawLeg(
  ctx: CanvasRenderingContext2D,
  center: Point,
  side: -1 | 1,
  index: number,
  stride: number,
  scale: number,
) {
  const legNumber = side === -1 ? index : index + 4;
  const group = (index + (side === 1 ? 1 : 0)) % 2;
  const cycle = (stride + group * 0.5) % 1;
  const isSwinging = cycle > 0.54;
  const swing = isSwinging ? (cycle - 0.54) / 0.46 : 0;
  const lift = isSwinging ? Math.sin(swing * Math.PI) : 0;
  const spread = (index - 1.5) * 17 * scale;
  const attach: Point = { x: center.x + side * 5 * scale, y: center.y + spread * 0.44 };
  const forward = side * (index === 0 ? 0.88 : index === 1 ? 1.08 : index === 2 ? 0.96 : 0.74);
  const reach = (72 + (index === 1 ? 10 : 0)) * scale;
  const phaseArc = Math.sin(swing * Math.PI) * 10 * scale;
  const plantedOffset = isSwinging ? 0 : (cycle / 0.54) * side * 18 * scale;
  const knee: Point = {
    x: attach.x + side * (25 + index * 3) * scale + phaseArc * forward,
    y: center.y + spread - lift * 30 * scale,
  };
  const ankle: Point = {
    x: attach.x + forward * 45 * scale + phaseArc * 0.7,
    y: center.y + spread * 1.8 - lift * 18 * scale,
  };
  const foot: Point = {
    x: attach.x + forward * reach + plantedOffset,
    y: center.y + spread * 2.15 - lift * 4 * scale,
  };

  drawSegment(ctx, attach, knee, scale, 0.88);
  drawSegment(ctx, knee, ankle, scale, 0.95);
  drawSegment(ctx, ankle, foot, scale, 0.9);
  drawNode(ctx, knee, 2.5 * scale, 0.92);
  drawNode(ctx, ankle, 2.1 * scale, 0.82);
  drawNode(ctx, foot, 2.1 * scale, isSwinging ? 0.95 : 0.7);

  if (isSwinging && swing > 0.72) {
    ctx.save();
    ctx.globalAlpha = (swing - 0.72) * 1.8;
    ctx.strokeStyle = ICE_BLUE;
    ctx.lineWidth = 0.8 * scale;
    ctx.beginPath();
    ctx.arc(foot.x, foot.y, 7 * scale, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // A tiny leading marker keeps each of the eight leg rhythms visually distinct.
  if (legNumber % 3 === 0) drawNode(ctx, attach, 1.5 * scale, 0.65);
}

function drawSpider(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, elapsed: number, paused: boolean) {
  const stride = (elapsed * 0.0048) % 1;
  const bodyBob = paused ? Math.sin(elapsed * 0.004) * 0.8 : Math.abs(Math.sin(elapsed * 0.0096)) * 2.4;
  const center = { x, y: y - bodyBob };

  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  // Eight legs: four on each side, with a fast alternating tetrapod cadence.
  for (const side of [-1, 1] as const) {
    for (let index = 0; index < 4; index += 1) {
      drawLeg(ctx, center, side, index, stride, scale);
    }
  }

  // Two linked wireframe body segments keep the silhouette recognisably spider-like.
  ctx.strokeStyle = ICE_BLUE;
  ctx.lineWidth = 1.3 * scale;
  ctx.beginPath();
  ctx.ellipse(center.x - 5 * scale, center.y + 1 * scale, 12 * scale, 9 * scale, -0.1, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(center.x + 8 * scale, center.y - 1 * scale, 8 * scale, 7 * scale, 0.08, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = ELECTRIC_BLUE;
  ctx.lineWidth = 0.9 * scale;
  ctx.beginPath();
  ctx.moveTo(center.x - 15 * scale, center.y + 1 * scale);
  ctx.lineTo(center.x + 15 * scale, center.y - 1 * scale);
  ctx.moveTo(center.x - 5 * scale, center.y - 8 * scale);
  ctx.lineTo(center.x - 5 * scale, center.y + 10 * scale);
  ctx.moveTo(center.x + 8 * scale, center.y - 7 * scale);
  ctx.lineTo(center.x + 8 * scale, center.y + 6 * scale);
  ctx.stroke();
  for (const side of [-1, 1] as const) {
    for (let index = 0; index < 4; index += 1) {
      drawNode(ctx, { x: center.x + side * 5 * scale, y: center.y + (index - 1.5) * 7.5 * scale }, 1.6 * scale, 0.9);
    }
  }
  drawNode(ctx, center, 3.4 * scale, 1);

  // Small eye cluster at the leading edge, with a subtle scan/look during the pause.
  for (let eye = 0; eye < 6; eye += 1) {
    const angle = -1.1 + eye * 0.44;
    drawNode(
      ctx,
      { x: center.x + Math.cos(angle) * 9 * scale, y: center.y - 4 * scale + Math.sin(angle) * 6 * scale },
      1.35 * scale,
      paused ? 1 : 0.72,
    );
  }
  ctx.restore();
}

export default function DigitalSpider() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    const start = performance.now();

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const render = (now: number) => {
      const elapsed = now - start;
      const cycle = elapsed % 32000;
      const visible = cycle > 4200 && cycle < 24500;
      ctx.clearRect(0, 0, width, height);

      if (visible) {
        const travel = Math.min(1, Math.max(0, (cycle - 4200) / 20300));
        const paused = travel > 0.43 && travel < 0.57;
        const progress = paused ? 0.5 : travel;
        const x = -130 + (width + 260) * progress;
        const y = Math.min(height - 130, Math.max(145, height * 0.53 + Math.sin(travel * Math.PI * 2) * 28));
        const scale = Math.max(0.78, Math.min(1.15, width / 980));
        drawSpider(ctx, x, y, scale, elapsed, paused);
      }
      frame = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="digital-spider" aria-hidden="true" />;
}
