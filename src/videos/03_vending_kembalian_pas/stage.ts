import { SegmentId } from './timeline';

export interface CharacterPose {
  id: 'buyer' | 'canteen_keeper' | 'technician';
  x: number;
  y: number;
  scale: number;
  expression: 'curious' | 'calm_smug' | 'shocked' | 'nervous_sweat' | 'focused';
  holdingProp?: 'coin' | 'coffee' | 'access_card' | 'clipboard' | null;
}

export interface StageState {
  segmentId: SegmentId;
  timeSec: number;
  characters: CharacterPose[];
  cansRemaining: number;
  coinsCount: number;
  secretChuteActive: boolean;
}

export function computeStageState(segmentId: SegmentId, timeSec: number): StageState {
  const localT = Math.max(0, timeSec);
  const pulse = Math.sin(localT * 3);

  switch (segmentId) {
    case 'hook':
      return {
        segmentId,
        timeSec,
        cansRemaining: Math.max(8, 36 - Math.floor(localT * 3)),
        coinsCount: 6 + Math.floor(localT),
        secretChuteActive: false,
        characters: [
          {
            id: 'buyer',
            x: 340,
            y: 780,
            scale: 1,
            expression: 'curious',
            holdingProp: 'coin',
          },
        ],
      };
    case 'setup':
      return {
        segmentId,
        timeSec,
        cansRemaining: 20,
        coinsCount: 12,
        secretChuteActive: false,
        characters: [
          {
            id: 'canteen_keeper',
            x: 270,
            y: 790,
            scale: 1,
            expression: 'curious',
            holdingProp: 'coffee',
          },
          {
            id: 'technician',
            x: 740,
            y: 790,
            scale: 1.02 + pulse * 0.01,
            expression: 'calm_smug',
            holdingProp: null,
          },
        ],
      };
    case 'herring':
      return {
        segmentId,
        timeSec,
        cansRemaining: 16,
        coinsCount: 14,
        secretChuteActive: false,
        characters: [
          {
            id: 'canteen_keeper',
            x: 420,
            y: 790,
            scale: 1,
            expression: 'focused',
            holdingProp: 'clipboard',
          },
        ],
      };
    case 'turn':
      return {
        segmentId,
        timeSec,
        cansRemaining: 7,
        coinsCount: 15,
        secretChuteActive: true,
        characters: [
          {
            id: 'canteen_keeper',
            x: 310,
            y: 790,
            scale: 1,
            expression: 'shocked',
            holdingProp: 'clipboard',
          },
          {
            id: 'buyer',
            x: 720,
            y: 790,
            scale: 1,
            expression: 'shocked',
            holdingProp: null,
          },
        ],
      };
    case 'reveal':
      return {
        segmentId,
        timeSec,
        cansRemaining: 4,
        coinsCount: 16,
        secretChuteActive: true,
        characters: [
          {
            id: 'technician',
            x: 820,
            y: 830,
            scale: 0.9,
            expression: 'nervous_sweat',
            holdingProp: 'access_card',
          },
        ],
      };
    case 'punchline':
    default:
      return {
        segmentId: 'punchline',
        timeSec,
        cansRemaining: 2,
        coinsCount: 16,
        secretChuteActive: true,
        characters: [
          {
            id: 'technician',
            x: 540,
            y: 770,
            scale: 1.15 + Math.sin(localT * 6) * 0.02,
            expression: 'nervous_sweat',
            holdingProp: 'access_card',
          },
        ],
      };
  }
}
