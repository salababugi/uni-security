import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Card } from '@/components/ui/card';

interface BarcodeDisplayProps {
  value: string;
  size?: number;
}

export function BarcodeDisplay({ value, size = 200 }: BarcodeDisplayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!canvasRef.current || !value) return;

    QRCode.toCanvas(
      canvasRef.current,
      value,
      {
        width: size,
        margin: 2,
        color: {
          dark: '#0D1B2A',
          light: '#FFFFFF',
        },
      },
      (err) => {
        if (err) {
          setError('Failed to generate barcode');
          console.error(err);
        } else {
          setError(null);
        }
      }
    );
  }, [value, size]);

  if (error) {
    return (
      <Card className="p-4 text-center text-destructive">
        <p>{error}</p>
      </Card>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <canvas ref={canvasRef} className="rounded-lg border-2 border-border" />
      <p className="text-sm text-muted-foreground font-mono">{value}</p>
    </div>
  );
}
