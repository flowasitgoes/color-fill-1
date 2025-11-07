import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Pattern } from '../../models/pattern.model';
import { Shape, ShapeType } from '../../models/shape.model';

@Component({
  selector: 'app-shape-renderer',
  imports: [CommonModule],
  templateUrl: './shape-renderer.component.html',
  styleUrl: './shape-renderer.component.css'
})
export class ShapeRendererComponent {
  @Input() pattern!: Pattern;
  
  readonly ShapeType = ShapeType;

  /**
   * 生成正三角形的路径
   * @param shape 形状对象
   * @returns SVG路径字符串
   */
  getTrianglePath(shape: Shape): string {
    const size = shape.size;
    const height = (Math.sqrt(3) / 2) * size; // 正三角形高度
    
    // 正三角形的三个顶点（以中心为原点）
    const points = [
      { x: 0, y: -height * 2/3 },           // 顶点
      { x: -size/2, y: height * 1/3 },      // 左下
      { x: size/2, y: height * 1/3 }        // 右下
    ];
    
    return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y} L ${points[2].x} ${points[2].y} Z`;
  }

  /**
   * 获取形状的变换属性
   * @param shape 形状对象
   * @returns 变换字符串
   */
  getTransform(shape: Shape): string {
    return `translate(${shape.position.x}, ${shape.position.y}) rotate(${shape.rotation})`;
  }
}

