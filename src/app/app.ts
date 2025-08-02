import { Component } from '@angular/core';
import { Toolbar } from "./components/toolbar/toolbar";
import { Widget } from "./components/widget/widget";
import { WidgetCountry } from "./components/widget/widget-country";
import { WidgetSubregion } from "./components/widget/widget-subregion";

@Component({
  selector: 'app-root',
  imports: [Toolbar, Widget, WidgetCountry, WidgetSubregion],
  template: `
    <app-toolbar></app-toolbar>
    <main class="content">
      <app-widget widget="Country">
        <app-widget-country/>
      </app-widget>
      <app-widget widget="Subregion">
        <app-widget-subregion/>
      </app-widget>
    </main>
  `,
  styleUrl: './app.scss'
})
export class App {
  protected title = 'solid-principles';
}
