import { useMemo } from 'react';

const HEIGHTS = [18, 24, 28, 20, 32, 22, 26, 18, 30, 24, 16, 28, 22, 32, 20];

export default function GrassScene() {
  const count = useMemo(() => Math.ceil(window.innerWidth / 14) + 6, []);

  return (
    <div className="hero-scene" aria-hidden="true">
      <div className="scene-bricks" />
      <div className="scene-grass">
        {Array.from({ length: count }, (_, i) => (
          <div
            key={i}
            className="grass-blade"
            style={{ height: HEIGHTS[i % HEIGHTS.length] + 'px', width: '10px' }}
          />
        ))}
      </div>
      <div className="scene-ground" />
    </div>
  );
}
