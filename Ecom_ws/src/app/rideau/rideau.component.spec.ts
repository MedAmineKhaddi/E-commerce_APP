import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RideauComponent } from './rideau.component';

describe('RideauComponent', () => {
  let component: RideauComponent;
  let fixture: ComponentFixture<RideauComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RideauComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RideauComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
