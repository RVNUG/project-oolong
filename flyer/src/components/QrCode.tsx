import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

interface QrCodeProps {
  url: string;
  size?: number;
  className?: string;
}

export function QrCode({ url, size = 96, className }: QrCodeProps) {
  const [svg, setSvg] = useState<string>('');
  const trimmed = url.trim();

  useEffect(() => {
    let cancelled = false;
    if (!trimmed) {
      setSvg('');
      return;
    }

    QRCode.toString(trimmed, {
      type: 'svg',
      width: size,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: { dark: '#202020', light: '#ffffff' },
    })
      .then((markup) => {
        if (!cancelled) setSvg(markup);
      })
      .catch(() => {
        if (!cancelled) setSvg('');
      });

    return () => {
      cancelled = true;
    };
  }, [trimmed, size]);

  if (!trimmed || !svg) {
    return (
      <div
        className={className ? `${className} flyer-qr-placeholder` : 'flyer-qr-placeholder'}
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        QR
      </div>
    );
  }

  return (
    <div
      className={className}
      style={{ width: size, height: size }}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
