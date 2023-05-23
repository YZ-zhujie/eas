import { TrueOrFalsePipe } from './true-or-false.pipe';

describe('TrueOrFalsePipe', () => {
  it('create an instance', () => {
    const pipe = new TrueOrFalsePipe();
    expect(pipe.transform(false)).toEqual('否');
    expect(pipe.transform(true)).toEqual('是');
    expect(pipe).toBeTruthy();
  });
});
