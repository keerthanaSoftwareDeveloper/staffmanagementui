import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Staffregister } from './staffregister';

describe('Staffregister', () => {
  let component: Staffregister;
  let fixture: ComponentFixture<Staffregister>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Staffregister]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Staffregister);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
