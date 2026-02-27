import { useEffect, useState } from 'react';

interface LoaderProps {
  isLoading: boolean;
  size?: number;
}

export function Loader({ isLoading, size = 48 }: LoaderProps) {
  const [visible, setVisible] = useState(isLoading);

  useEffect(() => {
    if (isLoading) {
      setVisible(true);
    } else {
      // Small delay before hiding for smooth transition
      const timer = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm transition-opacity duration-300 ${
        isLoading ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <img
          src="https://res.cloudinary.com/dcclzhsim/video/upload/e_loop/v1700000000/_users_6effaa63-f16b-4619-b303-f537c7d4ea75_generated_b188b2af-2c6c-4b18-b7fe-cf91b18a6cbd_generated_video_r5gcce.gif"
          alt="Loading..."
          width={size}
          height={size}
          className="animate-pulse"
          style={{ objectFit: 'contain' }}
        />
        <p className="text-sm text-muted-foreground animate-pulse">
          Cargando...
        </p>
      </div>
    </div>
  );
}
