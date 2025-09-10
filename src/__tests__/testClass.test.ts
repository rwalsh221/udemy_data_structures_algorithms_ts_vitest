import { describe, it, expect } from 'vitest';
import TestClass from '../testClass';

describe('Test the testClass', () => {
  it('should return 4', () => {
    const testClass = new TestClass();
    const result = testClass.add();

    expect(result).toEqual(4);
  });
});
