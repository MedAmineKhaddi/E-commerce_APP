import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TerrasseComponent } from './terrasse.component';

describe('TerrasseComponent', () => {
  let component: TerrasseComponent;
  let fixture: ComponentFixture<TerrasseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TerrasseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TerrasseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
