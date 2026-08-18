import React, { useEffect, useRef } from 'react';

export const ChemistryCanvas: React.FC<{ className?: string }> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle nodes representing atoms/molecules
    const particleCount = Math.min(Math.floor((width * height) / 18000), 45);
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      label?: string;
    }> = [];

    const colors = ['rgba(11, 61, 145, 0.4)', 'rgba(0, 194, 168, 0.4)', 'rgba(255, 193, 7, 0.35)'];
    const chemistrySymbols = ['H', 'C', 'N', 'O', 'Fe', 'Cu', 'Zn', 'Cl', 'Na', 'e⁻', 'ΔH', 'pH', 'π'];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: Math.random() * 8 + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        label: Math.random() > 0.4 ? chemistrySymbols[Math.floor(Math.random() * chemistrySymbols.length)] : undefined,
      });
    }

    const drawBenzene = (x: number, y: number, size: number, angle: number, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = `rgba(11, 61, 145, ${alpha})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const px = size * Math.cos(a);
        const py = size * Math.sin(a);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();

      // Inner resonance ring
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.6, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0, 194, 168, ${alpha * 0.8})`;
      ctx.stroke();
      ctx.restore();
    };

    let benzeneAngle = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      benzeneAngle += 0.002;

      // Draw background decorative benzene structures
      drawBenzene(width * 0.85, height * 0.25, 45, benzeneAngle, 0.15);
      drawBenzene(width * 0.1, height * 0.75, 35, -benzeneAngle * 0.8, 0.12);
      drawBenzene(width * 0.9, height * 0.8, 55, benzeneAngle * 0.5, 0.1);

      // Connect nearby particles with bonds
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 194, 168, ${0.25 * (1 - dist / 130)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw and update particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        if (p.label) {
          ctx.font = '600 10px Poppins, sans-serif';
          ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.label, p.x, p.y);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="chemistry-canvas-background"
      className={`absolute inset-0 pointer-events-none z-0 ${className}`}
    />
  );
};
