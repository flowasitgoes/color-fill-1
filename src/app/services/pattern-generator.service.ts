import { Injectable } from '@angular/core';
import { Pattern } from '../models/pattern.model';
import { Shape, ShapeType, Position } from '../models/shape.model';

@Injectable({
  providedIn: 'root'
})
export class PatternGeneratorService {
  private readonly MIN_SHAPES = 1;
  private readonly MAX_SHAPES = 5;
  private readonly BASE_SIZE = 40;
  private readonly CANVAS_WIDTH = 200;
  private readonly CANVAS_HEIGHT = 200;

  constructor() { }

  /**
   * 生成指定数量的图形组合
   * @param count 要生成的图形组合数量
   * @returns 图形组合数组
   */
  generatePatterns(count: number): Pattern[] {
    const patterns: Pattern[] = [];
    
    for (let i = 0; i < count; i++) {
      patterns.push(this.generateSinglePattern(i));
    }
    
    return patterns;
  }

  /**
   * 生成单个图形组合
   * @param index 索引
   * @returns 单个图形组合
   */
  private generateSinglePattern(index: number): Pattern {
    const triangleCount = this.getRandomInt(this.MIN_SHAPES, this.MAX_SHAPES);
    const squareCount = this.getRandomInt(this.MIN_SHAPES, this.MAX_SHAPES);
    
    const shapes: Shape[] = [];
    
    // 生成三角形
    for (let i = 0; i < triangleCount; i++) {
      shapes.push(this.createShape(ShapeType.TRIANGLE, `${index}-tri-${i}`));
    }
    
    // 生成正方形
    for (let i = 0; i < squareCount; i++) {
      shapes.push(this.createShape(ShapeType.SQUARE, `${index}-sq-${i}`));
    }
    
    // 排列形状
    this.arrangeShapes(shapes);
    
    return {
      id: `pattern-${index}`,
      shapes,
      createdAt: new Date()
    };
  }

  /**
   * 创建形状
   * @param type 形状类型
   * @param id 形状ID
   * @returns 形状对象
   */
  private createShape(type: ShapeType, id: string): Shape {
    return {
      id,
      type,
      position: { x: 0, y: 0 }, // 初始位置，稍后会被排列
      size: this.getRandomSize(),
      rotation: this.getRandomRotation()
    };
  }

  /**
   * 排列形状，避免重叠
   * @param shapes 形状数组
   */
  private arrangeShapes(shapes: Shape[]): void {
    const positions: Position[] = [];
    const padding = 10;
    
    for (const shape of shapes) {
      let attempts = 0;
      let position: Position;
      let overlapping = true;
      
      // 尝试找到不重叠的位置，最多尝试50次
      while (overlapping && attempts < 50) {
        position = this.getRandomPosition(shape.size);
        overlapping = this.checkOverlap(position, shape.size, positions, padding);
        attempts++;
      }
      
      // 如果找不到不重叠的位置，使用最后一个尝试的位置
      if (overlapping && attempts >= 50) {
        position = this.getRandomPosition(shape.size);
      }
      
      shape.position = position!;
      positions.push(position!);
    }
  }

  /**
   * 检查位置是否与已有位置重叠
   * @param newPos 新位置
   * @param size 形状大小
   * @param existingPositions 已有位置数组
   * @param padding 间距
   * @returns 是否重叠
   */
  private checkOverlap(
    newPos: Position, 
    size: number, 
    existingPositions: Position[], 
    padding: number
  ): boolean {
    const minDistance = size + padding;
    
    for (const pos of existingPositions) {
      const distance = Math.sqrt(
        Math.pow(newPos.x - pos.x, 2) + Math.pow(newPos.y - pos.y, 2)
      );
      
      if (distance < minDistance) {
        return true;
      }
    }
    
    return false;
  }

  /**
   * 获取随机位置
   * @param size 形状大小
   * @returns 随机位置
   */
  private getRandomPosition(size: number): Position {
    const margin = size + 10;
    return {
      x: this.getRandomInt(margin, this.CANVAS_WIDTH - margin),
      y: this.getRandomInt(margin, this.CANVAS_HEIGHT - margin)
    };
  }

  /**
   * 获取随机大小
   * @returns 随机大小
   */
  private getRandomSize(): number {
    const minSize = this.BASE_SIZE * 0.7;
    const maxSize = this.BASE_SIZE * 1.3;
    return this.getRandomInt(minSize, maxSize);
  }

  /**
   * 获取随机旋转角度
   * @returns 随机角度（0-359度）
   */
  private getRandomRotation(): number {
    return this.getRandomInt(0, 360);
  }

  /**
   * 获取随机整数
   * @param min 最小值（包含）
   * @param max 最大值（包含）
   * @returns 随机整数
   */
  private getRandomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}

