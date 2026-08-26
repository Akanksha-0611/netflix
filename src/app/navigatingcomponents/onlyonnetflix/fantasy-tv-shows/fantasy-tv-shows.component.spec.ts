import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FantasyTvShowsComponent } from './fantasy-tv-shows.component';

describe('FantasyTvShowsComponent', () => {
  let component: FantasyTvShowsComponent;
  let fixture: ComponentFixture<FantasyTvShowsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FantasyTvShowsComponent]
    });
    fixture = TestBed.createComponent(FantasyTvShowsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
