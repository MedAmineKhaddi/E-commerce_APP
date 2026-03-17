import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChambreAmiComponent } from './chambre-ami.component';

describe('ChambreAmiComponent', () => {
  let component: ChambreAmiComponent;
  let fixture: ComponentFixture<ChambreAmiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChambreAmiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChambreAmiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
