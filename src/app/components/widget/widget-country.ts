import { Component, inject } from '@angular/core';
import { Country } from '../../services/country';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-widget-country',
  imports: [AsyncPipe],
  template: `
    @let country = country$ | async;
    <section class="body">
      <h3>{{ country?.[0]?.name?.common }}</h3>
      <h4>{{ country?.[0]?.subregion }}</h4>
      <img class="flag" src="{{ country?.[0]?.flags?.png }}" alt="Flag of {{ country?.[0]?.name?.common }}">
    </section>
  `,
  styles: `
    .flag {
      width: 100px;
      height: 75px; 
      border: 1px solid #e0e0e0; 
      border-radius: 8px; 
      object-fit: cover;
    }

    .body {
      margin-top: 1rem;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    }
  `
})
export class WidgetCountry {
  private countryService = inject(Country);
  country$ = this.countryService.getCountry('brazil');
}
