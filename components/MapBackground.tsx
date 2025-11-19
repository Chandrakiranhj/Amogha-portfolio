import React, { useEffect, useRef } from 'react';

export const MapBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    // Logistics Nodes (Hubs)
    const nodes: { x: number; y: number; size: number; pulse: number; connections: number[] }[] = [];
    const nodeCount = 30;

    // Initialize Nodes
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 1,
        pulse: Math.random() * Math.PI,
        connections: []
      });
    }

    // Create Connections (Graph)
    nodes.forEach((node, i) => {
      nodes.forEach((otherNode, j) => {
        if (i === j) return;
        const dist = Math.hypot(node.x - otherNode.x, node.y - otherNode.y);
        if (dist < 200 && node.connections.length < 3) {
          node.connections.push(j);
        }
      });
    });

    // Particles (Cargo)
    const particles: { from: number; to: number; progress: number; speed: number }[] = [];
    
    const spawnParticle = () => {
        if (particles.length > 15) return;
        const startIdx = Math.floor(Math.random() * nodes.length);
        if (nodes[startIdx].connections.length > 0) {
            const endIdx = nodes[startIdx].connections[Math.floor(Math.random() * nodes[startIdx].connections.length)];
            particles.push({
                from: startIdx,
                to: endIdx,
                progress: 0,
                speed: 0.005 + Math.random() * 0.01
            });
        }
    };

    const draw = () => {
      // Dark cyber background with trail effect
      ctx.fillStyle = 'rgba(2, 6, 23, 0.2)';
      ctx.fillRect(0, 0, width, height);

      // Draw Grid
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.3)';
      ctx.lineWidth = 1;
      const gridSize = 50;
      // Just a subtle static grid if needed, but we used CSS for main grid. 
      // Let's stick to network here.

      // Draw Connections
      nodes.forEach((node) => {
        node.connections.forEach((targetIdx) => {
          const target = nodes[targetIdx];
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(target.x, target.y);
          ctx.strokeStyle = 'rgba(61, 205, 88, 0.1)';
          ctx.lineWidth = 1;
          ctx.stroke();
        });
      });

      // Draw Nodes
      nodes.forEach((node) => {
        node.pulse += 0.05;
        const currentSize = node.size + Math.sin(node.pulse) * 1.5;
        
        // Outer Glow
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, currentSize * 4);
        gradient.addColorStop(0, 'rgba(61, 205, 88, 0.6)');
        gradient.addColorStop(1, 'rgba(61, 205, 88, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, currentSize * 4, 0, Math.PI * 2);
        ctx.fill();

        // Core
        ctx.fillStyle = '#3dcd58';
        ctx.beginPath();
        ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw & Update Particles
      if (Math.random() > 0.95) spawnParticle();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.progress += p.speed;
        
        if (p.progress >= 1) {
          particles.splice(i, 1);
          continue;
        }

        const start = nodes[p.from];
        const end = nodes[p.to];
        
        const x = start.x + (end.x - start.x) * p.progress;
        const y = start.y + (end.y - start.y) * p.progress;

        ctx.fillStyle = '#fff';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#3dcd58';
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      requestAnimationFrame(draw);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    const animationId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none"
    />
  );
};