import { SegmentId } from './timeline';

export interface VisualLook {
  backgroundTop: string;
  backgroundBottom: string;
  accentColor: string;
  strokeColor: string;
  strokeWidth: number;
  vignetteOpacity: number;
}

export const BASE_LOOK: VisualLook = {
  backgroundTop: '#F4F6F9',
  backgroundBottom: '#E2E8F0',
  accentColor: '#2563EB',
  strokeColor: '#111827',
  strokeWidth: 4,
  vignetteOpacity: 0.14,
};

export function getLookForSegment(segmentId: SegmentId): VisualLook {
  if (segmentId === 'reveal') {
    return {
      ...BASE_LOOK,
      backgroundTop: '#EEF2FF',
      backgroundBottom: '#E0E7FF',
      accentColor: '#DC2626',
      vignetteOpacity: 0.08,
    };
  }
  if (segmentId === 'punchline') {
    return {
      ...BASE_LOOK,
      backgroundTop: '#FEF2F2',
      backgroundBottom: '#FEE2E2',
      accentColor: '#D97706',
      vignetteOpacity: 0.2,
    };
  }
  return BASE_LOOK;
}
