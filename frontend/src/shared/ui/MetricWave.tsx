import { memo, useId } from "react";

// Decorative wire contours. There is deliberately no axis or trend value.
export const MetricWave = memo(function MetricWave({ variant }: { variant: number }) {
  const id = useId();
  const lines = Array.from({ length: 24 }, (_, index) => {
    const t = index / 23;
    const peak = [51, 68, 40, 61][variant];
    const a = [34, 3, 53, 19][variant];
    const b = [22, 48, -3, 35][variant];
    return <path key={index} d={`M-2 ${55 + 6 * t}
      C${peak} ${60 - t * 36} ${peak - 6} ${a + t * 74} ${peak + 26} ${30 + 30 * t}
      S118 ${b - 47 * t} 164 ${6 + 58 * t}`} />;
  });
  return (
    <svg className="contours" aria-hidden="true" viewBox="0 0 150 68" preserveAspectRatio="none" fill="none" strokeWidth=".85">
      <defs><linearGradient id={id}>
        <stop offset="0" stopColor="currentColor" stopOpacity="0" />
        <stop offset=".67" stopColor="currentColor" stopOpacity=".86" />
        <stop offset="1" stopColor="currentColor" stopOpacity=".25" />
      </linearGradient></defs>
      <g stroke={`url(#${id})`}>{lines}</g>
    </svg>
  );
});
