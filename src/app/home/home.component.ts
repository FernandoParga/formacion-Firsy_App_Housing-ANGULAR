import { Component, inject, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { HousingLocation } from "../housing-location/housing-location.component";
import { HousingLocationInfo } from "../housinglocation.interface";
import { HousingService } from "../housing.service";
@Component({
  selector: "app-home",
  imports: [CommonModule, HousingLocation],
  template: `
    <section>
      <form (submit)="$event.preventDefault()">
        <input type="text" placeholder="Filter by city" #filter (keydown.enter)="filterResults(filter.value)" />
        <button class="primary" type="button" (click)="filterResults(filter.value)">Search</button>
      </form>
    </section>
    <section class="results">
      @for (housingLocation of filteredLocationList(); track $index) {
        <app-housing-location [housingLocation]="housingLocation" />
      }
    </section>
  `,
  styleUrls: ["./home.css"],
})
export class Home {
  housingLocationList: HousingLocationInfo[] = [];
  housingService: HousingService = inject(HousingService);
  filteredLocationList = signal<HousingLocationInfo[]>([]);

  constructor() {
    this.housingService.getAllHousingLocations().then((housingLocationList: HousingLocationInfo[]) => {
      this.housingLocationList = housingLocationList;
      this.filteredLocationList.set(housingLocationList);
    });
  }

  filterResults(text: string) {
    if (!text) {
      this.filteredLocationList.set(this.housingLocationList);
      return;
    }
    const filtered = this.housingLocationList.filter((housingLocation) =>
      housingLocation?.city.toLowerCase().includes(text.toLowerCase()),
    );
    this.filteredLocationList.set(filtered);
  }
}
