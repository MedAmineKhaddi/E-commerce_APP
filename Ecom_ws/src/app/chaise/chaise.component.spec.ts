import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChaiseComponent } from './chaise.component';

describe('ChaiseComponent', () => {
  let component: ChaiseComponent;
  let fixture: ComponentFixture<ChaiseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChaiseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChaiseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
