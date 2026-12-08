export interface SolidBounds {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  kind: 'vending_machine' | 'counter' | 'secret_chute' | 'locker';
}

export const STAGE_SOLIDS: SolidBounds[] = [
  {
    id: 'vending_main',
    x: 430,
    y: 360,
    width: 240,
    height: 460,
    kind: 'vending_machine',
  },
  {
    id: 'canteen_counter',
    x: 80,
    y: 780,
    width: 320,
    height: 150,
    kind: 'counter',
  },
  {
    id: 'hidden_chute_pipe',
    x: 650,
    y: 520,
    width: 190,
    height: 120,
    kind: 'secret_chute',
  },
  {
    id: 'side_room_locker',
    x: 820,
    y: 620,
    width: 160,
    height: 220,
    kind: 'locker',
  },
];

export function isPointInsideSolid(x: number, y: number, solid: SolidBounds): boolean {
  return (
    x >= solid.x &&
    x <= solid.x + solid.width &&
    y >= solid.y &&
    y <= solid.y + solid.height
  );
}
