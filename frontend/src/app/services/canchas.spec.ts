import { TestBed } from '@angular/core/testing';
import { Canchas } from './canchas';

describe('Canchas', () => {
  let service: Canchas;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Canchas);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
