import { useRef, useEffect, useCallback } from 'react';
import { usePlayerStore } from '../../stores/playerStore';
import clsx from 'clsx';

interface WaveformVisualizerProps {
  className?: string;
  variant?: 'bars' | 'wave' | 'circle';
  color?: string;
  barCount?: number;
  showIdle?: boolean;
}

export function WaveformVisualizer({
  className,
  variant = 'bars',
  color = '#00ff00',
  barCount = 64,
  showIdle = true,
}: WaveformVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const { waveformData, isPlaying } = usePlayerStore();

  const drawBars = useCallback((
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    data: number[]
  ) => {
    ctx.clearRect(0, 0, width, height);
    
    const barWidth = width / barCount;
    const step = Math.floor(data.length / barCount);
    
    // Create gradient
    const gradient = ctx.createLinearGradient(0, height, 0, 0);
    gradient.addColorStop(0, color);
    gradient.addColorStop(0.5, color);
    gradient.addColorStop(1, `${color}88`);
    
    ctx.fillStyle = gradient;
    
    for (let i = 0; i < barCount; i++) {
      const value = data[i * step] || 0;
      const barHeight = (value / 255) * height * 0.9;
      const x = i * barWidth;
      const y = height - barHeight;
      
      // Draw rounded bar
      const radius = barWidth * 0.3;
      ctx.beginPath();
      ctx.roundRect(x + 1, y, barWidth - 2, barHeight, [radius, radius, 0, 0]);
      ctx.fill();
    }
    
    // Add glow effect
    ctx.shadowBlur = 10;
    ctx.shadowColor = color;
  }, [barCount, color]);

  const drawWave = useCallback((
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    data: number[]
  ) => {
    ctx.clearRect(0, 0, width, height);
    
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.shadowBlur = 10;
    ctx.shadowColor = color;
    
    ctx.beginPath();
    
    const sliceWidth = width / data.length;
    let x = 0;
    
    for (let i = 0; i < data.length; i++) {
      const v = data[i] / 128.0;
      const y = (v * height) / 2;
      
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
      x += sliceWidth;
    }
    
    ctx.stroke();
    
    // Draw mirrored wave
    ctx.globalAlpha = 0.3;
    ctx.beginPath();
    x = 0;
    for (let i = 0; i < data.length; i++) {
      const v = data[i] / 128.0;
      const y = height - (v * height) / 2;
      
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
      x += sliceWidth;
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
  }, [color]);

  const drawCircle = useCallback((
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    data: number[]
  ) => {
    ctx.clearRect(0, 0, width, height);
    
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) * 0.3;
    
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.shadowBlur = 15;
    ctx.shadowColor = color;
    
    ctx.beginPath();
    
    for (let i = 0; i < data.length; i++) {
      const value = data[i] / 255;
      const angle = (i / data.length) * Math.PI * 2;
      const r = radius + value * radius * 0.5;
      const x = centerX + Math.cos(angle) * r;
      const y = centerY + Math.sin(angle) * r;
      
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    
    ctx.closePath();
    ctx.stroke();
    
    // Inner circle
    ctx.globalAlpha = 0.2;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.5, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.globalAlpha = 1;
  }, [color]);

  const drawIdle = useCallback((
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    time: number
  ) => {
    ctx.clearRect(0, 0, width, height);
    
    const barWidth = width / barCount;
    
    ctx.fillStyle = `${color}33`;
    
    for (let i = 0; i < barCount; i++) {
      // Subtle wave animation when idle
      const offset = Math.sin((time / 1000) + i * 0.2) * 0.1 + 0.1;
      const barHeight = height * offset;
      const x = i * barWidth;
      const y = height - barHeight;
      
      ctx.beginPath();
      ctx.roundRect(x + 1, y, barWidth - 2, barHeight, [2, 2, 0, 0]);
      ctx.fill();
    }
  }, [barCount, color]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (time: number) => {
      const rect = canvas.getBoundingClientRect();
      
      if (waveformData && isPlaying) {
        const data = variant === 'wave' ? waveformData.timeDomain : waveformData.frequency;
        
        switch (variant) {
          case 'bars':
            drawBars(ctx, rect.width, rect.height, data);
            break;
          case 'wave':
            drawWave(ctx, rect.width, rect.height, data);
            break;
          case 'circle':
            drawCircle(ctx, rect.width, rect.height, data);
            break;
        }
      } else if (showIdle) {
        drawIdle(ctx, rect.width, rect.height, time);
      } else {
        ctx.clearRect(0, 0, rect.width, rect.height);
      }
      
      animationRef.current = requestAnimationFrame(draw);
    };

    animationRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [waveformData, isPlaying, variant, showIdle, drawBars, drawWave, drawCircle, drawIdle]);

  return (
    <canvas
      ref={canvasRef}
      className={clsx(
        'w-full h-full',
        className
      )}
    />
  );
}

