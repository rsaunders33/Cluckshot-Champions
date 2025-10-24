
export interface Vector2D {
  x: number;
  y: number;
}

export type EggStatus = 'in-flight' | 'splattered' | 'fried';

export interface EggState {
  position: Vector2D;
  velocity: Vector2D;
  status: EggStatus;
}

export enum GameState {
  Ready = 'ready',
  Aiming = 'aiming',
  InFlight = 'in-flight',
  Result = 'result',
}
