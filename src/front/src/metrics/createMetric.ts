import { StatMetric } from '../types/dashboard';

type MetricInput = Omit<StatMetric, 'value' | 'numericValue' | 'trend'> & {
  raw: unknown; // عدد خام از API
};

// عدد خام را به فرمت کارت داشبورد تبدیل می‌کند
export const createMetric = ({ raw, ...rest }: MetricInput): StatMetric => ({
  ...rest,
  value: Number(raw).toLocaleString('en-US'),
  numericValue: Number(raw),
  trend: '',
});