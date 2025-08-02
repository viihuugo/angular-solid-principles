import { Component, inject, input } from '@angular/core';
import { Country } from '../../services/country';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-widget',
  imports: [AsyncPipe],
  template: `
    @if(widget() == 'country'){
      @let country = country$ | async;
      <ng-container >
        <div class="header">
          <h2>{{ country?.[0]?.name?.common }}</h2>
          <button>Click me</button>
        </div>
        <div class="body">
          <h4>{{ country?.[0]?.subregion }}</h4>
          <img class="flag" src="{{ country?.[0]?.flags?.png }}" alt="Flag of {{ country?.[0]?.name?.common }}">
        </div>
      </ng-container>
    }
    @if(widget() == 'subregion'){
      @let countries = subRegion$ | async;
      <ng-container >
        <div class="header">
          <h2>{{ countries?.subregionName }}</h2>
          <button>Click me</button>
        </div>
        <div class="body">
          <h4>Countries</h4>        
          @for(country of countries?.countries; track country){
            <p>{{country}}</p>
          }
        </div>
      </ng-container>
    }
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
  `,
})
export class Widget {
  widget = input.required<'country' | 'subregion'>()

  private countryService = inject(Country);
  country$ = this.countryService.getCountry('brazil');
  subRegion$ = this.countryService.getSubRegion('south america');
}
