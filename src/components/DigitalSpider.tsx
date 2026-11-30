import { useEffect, useRef } from "react";

type Point = { x: number; y: number };

const PURPLE = "#8B00FF";
const VIOLET = "#BF00FF";
const LAVENDER = "#D6A3FF";
const BLACK = "#050505";

function pointOnEllipse(cx: number, cy: number, rx: number, ry: number, angle: number): Point {
  return { x: cx + Math.cos(angle) * rx, y: cy + Math.sin(angle) * ry };
}

function drawLeg(
  ctx: CanvasRenderingContext2D,
  bodyX: number,
  bodyY: number,
  side: -1 | 1,
  index: number,
  walking: boolean,
  stride: number,
  scale: number,
) {
  const yOffset = (index - 1.5) * 18 * scale;
  const attach = { x: bodyX + side * 10 * scale, y: bodyY + yOffset };
  const direction = side * (1 + index * 0.12);
  const gait = walking ? Math.sin(stride + index * 1.7 + (side === 1 ? 0 : Math.PI)) : 0;
  const lift = walking ? Math.max(0, gait) : 0;
  const reach = (50 + index * 8 + gait * 9) * scale;
  const knee: Point = {
    x: attach.x + direction * (24 + index * 4) * scale,
    y: attach.y + (index - 1.5) * 8 * scale - lift * 10 * scale,
  };
  const foot: Point = {
    x: attach.x + direction * reach,
    y: attach.y + (index - 1.5) * 18 * scale - lift * 17 * scale,
  };

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "rgba(139, 0, 255, 0.34)";
  ctx.lineWidth = 8 * scale;
  ctx.beginPath();
  ctx.moveTo(attach.x, attach.y);
  ctx.lineTo(knee.x, knee.y);
  ctx.lineTo(foot.x, foot.y);
  ctx.stroke();
  ctx.strokeStyle = "#111111";
  ctx.lineWidth = 4.7 * scale;
  ctx.beginPath();
  ctx.moveTo(attach.x, attach.y);
  ctx.lineTo(knee.x, knee.y);
  ctx.lineTo(foot.x, foot.y);
  ctx.stroke();
  ctx.strokeStyle = `rgba(${index % 2 ? "191, 0, 255" : "139, 0, 255"}, ${0.72 - index * 0.08})`;
  ctx.lineWidth = 1.25 * scale;
  ctx.beginPath();
  ctx.moveTo(attach.x, attach.y);
  ctx.lineTo(knee.x, knee.y);
  ctx.lineTo(foot.x, foot.y);
  ctx.stroke();
  ctx.fillStyle = "#050505";
  ctx.beginPath();
  ctx.arc(knee.x, knee.y, 3.5 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PURPLE;
  ctx.lineWidth = 1 * scale;
  ctx.stroke();
  ctx.restore();
}

function drawSpider(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, time: number, look: number) {
  const walking = look < 0.1 || look > 0.76;
  const stride = time * 0.012;
  const bounce = walking ? Math.abs(Math.sin(stride * 2)) * 2.2 * scale : Math.sin(time * 0.004) * 0.7 * scale;
  const bodyY = y - bounce;

  ctx.save();
  ctx.translate(x, bodyY);

  for (const side of [-1, 1] as const) {
    for (let index = 0; index < 4; index += 1) {
      drawLeg(ctx, 0, 0, side, index, walking, stride, scale);
    }
  }

  const abdomen = ctx.createRadialGradient(-18 * scale, -18 * scale, 4 * scale, -4 * scale, 4 * scale, 46 * scale);
  abdomen.addColorStop(0, "#2c2c2c");
  abdomen.addColorStop(0.34, "#111111");
  abdomen.addColorStop(0.78, BLACK);
  abdomen.addColorStop(1, "#000000");
  ctx.fillStyle = abdomen;
  ctx.strokeStyle = "rgba(191, 0, 255, 0.72)";
  ctx.lineWidth = 1.7 * scale;
  ctx.beginPath();
  ctx.ellipse(-18 * scale, 3 * scale, 30 * scale, 39 * scale, -0.14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const thorax = ctx.createRadialGradient(7 * scale, -10 * scale, 2 * scale, 8 * scale, 0, 25 * scale);
  thorax.addColorStop(0, "#343434");
  thorax.addColorStop(0.5, "#151515");
  thorax.addColorStop(1, BLACK);
  ctx.fillStyle = thorax;
  ctx.strokeStyle = `rgba(214, 163, 255, ${0.65 + look * 0.25})`;
  ctx.lineWidth = 1.4 * scale;
  ctx.beginPath();
  ctx.ellipse(11 * scale, -2 * scale, 20 * scale, 24 * scale, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = "rgba(191, 0, 255, 0.36)";
  ctx.lineWidth = 1 * scale;
  ctx.beginPath();
  ctx.arc(-18 * scale, 3 * scale, 24 * scale, -2.2, 1.1);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-20 * scale, 2 * scale, 31 * scale, -1.9, 0.9);
  ctx.stroke();

  const eyeDirection = look > 0.5 ? -1 : 1;
  for (let eye = 0; eye < 4; eye += 1) {
    const eyePoint = pointOnEllipse(18 * scale, -13 * scale, (7 + (eye % 2) * 4) * scale, 10 * scale, eye < 2 ? Math.PI + eye * 0.18 : 0.1 + eye * 0.18);
    ctx.fillStyle = eye < 2 ? VIOLET : PURPLE;
    ctx.shadowColor = VIOLET;
    ctx.shadowBlur = 8 * scale;
    ctx.beginPath();
    ctx.arc(eyePoint.x + eyeDirection * 1.1 * scale, eyePoint.y, (1.5 + (eye % 2) * 0.7) * scale, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.shadowBlur = 0;

  ctx.strokeStyle = LAVENDER;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 1.3 * scale;
  ctx.beginPath();
  ctx.moveTo(28 * scale, 4 * scale);
  ctx.lineTo(39 * scale, 10 * scale);
  ctx.moveTo(28 * scale, 8 * scale);
  ctx.lineTo(38 * scale, 17 * scale);
  ctx.stroke();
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
        const pause = travel > 0.43 && travel < 0.57;
        const progress = pause ? 0.5 : travel;
        const x = -115 + (width + 230) * progress;
        const y = Math.min(height - 100, Math.max(145, height * 0.53 + Math.sin(travel * Math.PI * 2) * 34));
        const look = pause ? (Math.sin((cycle - 8700) * 0.004) + 1) / 2 : 0;
        const scale = Math.max(0.72, Math.min(1.08, width / 1050));
        drawSpider(ctx, x, y, scale, elapsed, look);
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
