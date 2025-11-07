import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ShapeRendererComponent } from './components/shape-renderer/shape-renderer.component';
import { PatternGeneratorService } from './services/pattern-generator.service';
import { Pattern } from './models/pattern.model';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, ShapeRendererComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('形状组合游戏');
  
  // 图形数量
  patternCount = 10;
  
  // 生成的图形组合数组
  patterns: Pattern[] = [];

  constructor(private patternGenerator: PatternGeneratorService) {}

  /**
   * 生成图形组合
   */
  generatePatterns(): void {
    if (this.patternCount < 1) {
      alert('请输入大于0的数量！');
      return;
    }
    
    if (this.patternCount > 100) {
      alert('数量不能超过100！');
      return;
    }
    
    this.patterns = this.patternGenerator.generatePatterns(this.patternCount);
  }

  /**
   * 计算网格列数
   */
  getGridColumns(): number {
    const count = this.patterns.length;
    
    if (count <= 4) return 2;
    if (count <= 9) return 3;
    if (count <= 16) return 4;
    return 5;
  }
}
