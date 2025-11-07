import { Shape } from './shape.model';

/**
 * 图形组合模型
 * 包含多个形状的组合
 
 
 */
export interface Pattern {
  id: string;
  shapes: Shape[];
  createdAt: Date;
}
