import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RangementComponent } from './rangement.component';

describe('RangementComponent', () => {
  let component: RangementComponent;
  let fixture: ComponentFixture<RangementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RangementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RangementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
