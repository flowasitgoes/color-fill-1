/**
 * 形状类型枚举
 */
export enum ShapeType {
  TRIANGLE = 'triangle',
  SQUARE = 'square'
}

/**
 * 位置接口
 */
export interface Position {
  x: number;
  y: number;
}

/**
 * 形状模型
 */
export interface Shape {
  id: string;
  type: ShapeType;
  position: Position;
  size: number;
  rotation: number; // 旋转角度（度数）
}

