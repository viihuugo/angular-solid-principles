import { Component } from '@angular/core';
import { Toolbar } from "./components/toolbar/toolbar";
import { Widget } from "./components/widget/widget";

@Component({
  selector: 'app-root',
  imports: [Toolbar, Widget],
  template: `
    <app-toolbar></app-toolbar>
    <main class="content">
      <app-widget widget="country"></app-widget>
      <app-widget widget="subregion"></app-widget>
    </main>
  `,
  styleUrl: './app.scss'
})
export class App {
  protected title = 'solid-principles';
}
