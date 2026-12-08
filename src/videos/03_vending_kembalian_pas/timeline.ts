export type SegmentId = 'hook' | 'setup' | 'herring' | 'turn' | 'reveal' | 'punchline';

export interface TimelineSegment {
  id: SegmentId;
  startSec: number;
  endSec: number;
  label: string;
  cameraPreset: 'wide' | 'closeup' | 'pan' | 'split' | 'diagram' | 'zoom_punch';
  showIllustration?: boolean;
}

export const FPS = 30;
export const TOTAL_DURATION_SEC = 54;

export const TIMELINE_SEGMENTS: TimelineSegment[] = [
  {
    id: 'hook',
    startSec: 0,
    endSec: 8,
    label: 'KEMBALIAN PAS, STOK TEKOR',
    cameraPreset: 'closeup',
  },
  {
    id: 'setup',
    startSec: 8,
    endSec: 17,
    label: 'TEKNISI SANTAI VS KANTIN CURIGA',
    cameraPreset: 'wide',
  },
  {
    id: 'herring',
    startSec: 17,
    endSec: 26,
    label: 'CEK GORESAN & GEMBOK UTUH',
    cameraPreset: 'pan',
  },
  {
    id: 'turn',
    startSec: 26,
    endSec: 35,
    label: 'KOIN SEDIKIT, KALENG HILANG BANYAK',
    cameraPreset: 'split',
  },
  {
    id: 'reveal',
    startSec: 35,
    endSec: 46,
    label: 'ILUSTRASI JALUR LOKER TERSEMBUNYI',
    cameraPreset: 'diagram',
    showIllustration: true,
  },
  {
    id: 'punchline',
    startSec: 46,
    endSec: 54,
    label: 'TERCIDUK KARTU AKSES',
    cameraPreset: 'zoom_punch',
  },
];

export function getSegmentAtTime(sec: number): TimelineSegment {
  return (
    TIMELINE_SEGMENTS.find((s) => sec >= s.startSec && sec < s.endSec) ??
    TIMELINE_SEGMENTS[TIMELINE_SEGMENTS.length - 1]
  );
}
