import { bounds, periodLabel, shift } from '../src/utils/date';
import en from '../src/i18n/locales/en.json';
import hi from '../src/i18n/locales/hi.json';

test('Today and date use local midnight and exclude the next day', () => {
  const instant = new Date(2026, 11, 31, 23, 59, 59, 999);
  const expected = { start: new Date(2026, 11, 31), end: new Date(2027, 0, 1) };
  expect(bounds('today', instant)).toEqual(expected);
  expect(bounds('date', instant)).toEqual(expected);
  expect(instant.getHours()).toBe(23);
});

test('Monday to Sunday includes a week that crosses New Year', () => {
  const expected = { start: new Date(2025, 11, 29), end: new Date(2026, 0, 5) };
  expect(bounds('week', new Date(2026, 0, 4))).toEqual(expected);
  expect(bounds('week', new Date(2025, 11, 29, 18))).toEqual(expected);
  expect(shift('week', new Date(2026, 0, 1), 1)).toEqual(expected.end);
});

test('month navigation from March 31 lands in leap-year February', () => {
  const feb = shift('month', new Date(2024, 2, 31), -1);
  expect(bounds('month', feb)).toEqual({
    start: new Date(2024, 1, 1),
    end: new Date(2024, 2, 1),
  });
  expect(shift('month', feb, 1)).toEqual(new Date(2024, 2, 1));
});

test('English and Hindi include the same labels and localized months', () => {
  expect(Object.keys(hi).sort()).toEqual(Object.keys(en).sort());
  for (const group of Object.keys(en) as Array<keyof typeof en>) {
    expect(Object.keys(hi[group]).sort()).toEqual(
      Object.keys(en[group]).sort(),
    );
  }
  expect(periodLabel('month', new Date(2026, 11, 17), 'hi')).toMatch(/[ऀ-ॿ]/);
});
