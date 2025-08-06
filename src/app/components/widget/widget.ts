import { Component } from '@angular/core';
import { WidgetBase } from './widget-base';

@Component({
  selector: 'app-widget',
  imports: [],
  template: `
    <div class="header">
      <h2>{{widget()}}</h2>
      <button>Click me</button>
    </div>
    <ng-content></ng-content>
  `,
  styles: `
    :host {
      display: block;
      border: #f0ebeb solid 1px;
      border-radius: 5px;
      padding: 15px;
      background-color: #fafafa;
      width: 400px;
      margin-left: 20px;
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
  `,
})
export class Widget extends WidgetBase {

  override doSomething(): void {
    super.doSomething()

    console.log('...');    
  }
}
