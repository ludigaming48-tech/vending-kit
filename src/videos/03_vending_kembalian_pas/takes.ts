import { TimelineSegment } from './timeline';

export interface CameraTake {
  zoom: number;
  panX: number;
  panY: number;
  shakePx: number;
  overlayBadge?: string;
}

export function resolveCameraTake(segment: TimelineSegment, elapsedInSegmentSec: number): CameraTake {
  switch (segment.cameraPreset) {
    case 'closeup':
      return {
        zoom: 1.25 + Math.min(0.15, elapsedInSegmentSec * 0.02),
        panX: -40,
        panY: -60,
        shakePx: 0,
        overlayBadge: 'KEMBALIAN PAS',
      };
    case 'wide':
      return {
        zoom: 1.0,
        panX: 0,
        panY: 0,
        shakePx: 0,
      };
    case 'pan':
      return {
        zoom: 1.12,
        panX: Math.sin(elapsedInSegmentSec * 1.1) * 140,
        panY: -20,
        shakePx: 0,
        overlayBadge: 'CEK FISIK & CCTV',
      };
    case 'split':
      return {
        zoom: 1.08,
        panX: 0,
        panY: -10,
        shakePx: elapsedInSegmentSec > 4 ? 1.5 : 0,
        overlayBadge: 'SELISIH STOK vs KOIN',
      };
    case 'diagram':
      return {
        zoom: 1.0,
        panX: 0,
        panY: 0,
        shakePx: 0,
        overlayBadge: 'ILUSTRASI',
      };
    case 'zoom_punch':
    default:
      return {
        zoom: 1.2 + Math.min(0.28, elapsedInSegmentSec * 0.04),
        panX: 0,
        panY: -80,
        shakePx: elapsedInSegmentSec < 2 ? 3 : 0,
        overlayBadge: 'TERBONGKAR',
      };
  }
}
