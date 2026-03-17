import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChambreAdolescentComponent } from './chambre-adolescent.component';

describe('ChambreAdolescentComponent', () => {
  let component: ChambreAdolescentComponent;
  let fixture: ComponentFixture<ChambreAdolescentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChambreAdolescentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChambreAdolescentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
