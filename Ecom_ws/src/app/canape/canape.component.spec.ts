import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CanapeComponent } from './canape.component';

describe('CanapeComponent', () => {
  let component: CanapeComponent;
  let fixture: ComponentFixture<CanapeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CanapeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CanapeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
