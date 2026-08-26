import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuspensefulMoviesComponent } from './suspenseful-movies.component';

describe('SuspensefulMoviesComponent', () => {
  let component: SuspensefulMoviesComponent;
  let fixture: ComponentFixture<SuspensefulMoviesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SuspensefulMoviesComponent]
    });
    fixture = TestBed.createComponent(SuspensefulMoviesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
