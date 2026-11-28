import type {
  ChartNormalizer,
  ChartOptions,
} from '@slink/feature/Layout/index';

export class AreaChart implements ChartNormalizer {
  normalize(options: ChartOptions): ChartOptions {
    return {
      ...options,
      fill: {
        type: 'solid',
        opacity: 0.18,
      },
      stroke: {
        curve: 'smooth',
        width: 3,
      },
    };
  }
}
