import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Spa } from './spa';
import { provideRouter } from '@angular/router';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('Spa', () => {
  let component: Spa;
  let fixture: ComponentFixture<Spa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Spa],
      providers: [provideRouter([]), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Spa);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
