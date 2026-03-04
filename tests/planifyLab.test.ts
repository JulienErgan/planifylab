import { planifyLab } from '../src/index';
import sampleOneInput from './fixtures/sampleOneInput.json';
import sampleOneOutput from './fixtures/sampleOneOutput.json';
import sampleTwoInput from './fixtures/sampleTwoInput.json';
import sampleTwoOutput from './fixtures/sampleTwoOutput.json';
import sampleThreeInput from './fixtures/sampleThreeInput.json';
import sampleThreeOutput from './fixtures/sampleThreeOutput.json';
import sampleSortingInput from './fixtures/sampleSortingInput.json';
import sampleSortingOutput from './fixtures/sampleSortingOutput.json';

describe("test provided samples", () => {
  it('should return the output for sample 1', () => {
    const result = planifyLab(sampleOneInput);
    expect(result).toEqual(sampleOneOutput);
  });

  it('should return the output for sample 2', () => {
    const result = planifyLab(sampleTwoInput);
    expect(result).toEqual(sampleTwoOutput);
  });

  it('should return the output for sample 3', () => {
    const result = planifyLab(sampleThreeInput);
    expect(result).toEqual(sampleThreeOutput);
  });
});

describe("test sample sorting", () => {
  it('should return the samples by ascending arrival time', () => {
    const result = planifyLab(sampleSortingInput);
    expect(result).toEqual(sampleSortingOutput);
  });
});
