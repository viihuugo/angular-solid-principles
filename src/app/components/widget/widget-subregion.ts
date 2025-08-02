import { Component, inject } from '@angular/core';
import { Country } from '../../services/country';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-widget-subregion',
  imports: [AsyncPipe],
  template: `
    @let countries = subRegion$ | async;
    <section class="body">
      <h3>{{ countries?.subregionName }}</h3>
      <h4>Countries</h4>        
      @for(country of countries?.countries; track country){
        <p>{{country}}</p>
      }
    </section>  
  `,
  styles: `
    .body {
      margin-top: 1rem;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    }  
  `
})
export class WidgetSubregion {
  private countryService = inject(Country);
  subRegion$ = this.countryService.getSubRegion('south america');
}
