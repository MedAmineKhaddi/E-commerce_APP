import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChambreParentalComponent } from './chambre-parental.component';

describe('ChambreParentalComponent', () => {
  let component: ChambreParentalComponent;
  let fixture: ComponentFixture<ChambreParentalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChambreParentalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChambreParentalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
