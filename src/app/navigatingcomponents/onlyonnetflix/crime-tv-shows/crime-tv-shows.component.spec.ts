import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrimeTvShowsComponent } from './crime-tv-shows.component';

describe('CrimeTvShowsComponent', () => {
  let component: CrimeTvShowsComponent;
  let fixture: ComponentFixture<CrimeTvShowsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CrimeTvShowsComponent]
    });
    fixture = TestBed.createComponent(CrimeTvShowsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
