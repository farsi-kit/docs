import type { ReactNode } from 'react';
import type { Demo } from './examples';

const missing = (
  <>
    <code>null</code> و <code>undefined</code>
  </>
);
const containers = (
  <>
    <code>{'{}'}</code> و <code>[]</code>
  </>
);
const invalid = (
  <>
    <code>null</code>، <code>undefined</code>، {containers}
  </>
);
const typeError = (
  <>
    {invalid} باعث پرتاب <code>TypeError</code> می‌شوند.
  </>
);
const onlyText = (
  <>
    فقط رشته بدهید. {invalid} و حتی عددی مثل <code>456</code> باعث پرتاب <code>TypeError</code>{' '}
    می‌شوند.
  </>
);
const text = (
  <>
    {containers} باعث پرتاب <code>TypeError</code> می‌شوند. برای {missing} خروجی رشتهٔ خالی است.
  </>
);
const mobile = (
  <>
    شماره را به‌صورت رشته بدهید. عدد <code>9120000000</code> یا آرایهٔ <code>['09120000000']</code>{' '}
    باعث پرتاب <code>TypeError</code> می‌شود.
  </>
);

export const inputNotes: Record<Demo, ReactNode> = {
  digitsEnToFa: <>ورودی باید رشته یا عدد باشد. {typeError}</>,
  digitsFaToEn: onlyText,
  digitsArToFa: onlyText,
  autoConvertDigitsToEN: (
    <>
      {containers} باعث پرتاب <code>TypeError</code> می‌شوند. تابع {missing} را بدون تغییر
      برمی‌گرداند.
    </>
  ),
  addCommas: <>برای {invalid} خروجی رشتهٔ خالی است. تابع در این حالت‌ها خطا پرتاب نمی‌کند.</>,
  numberToWords: (
    <>
      برای عدد اعشاری یا هر یک از مقادیر {invalid} تابع یک شیء <code>TypeError</code> برمی‌گرداند و{' '}
      <code>catch</code> اجرا نمی‌شود.
    </>
  ),
  normalizeText: text,
  toPersianChars: text,
  isPhoneNumberValid: (
    <>
      {mobile} برای {invalid} خروجی <code>false</code> است.
    </>
  ),
  getPhoneNumberPrefix: (
    <>
      {mobile} برای {invalid} خروجی رشتهٔ خالی است.
    </>
  ),
  phoneNumberDetail: (
    <>
      {mobile} برای {invalid} خروجی <code>null</code> است.
    </>
  ),
  phoneNumberNormalizer: (
    <>
      شمارهٔ نامعتبر و ورودی‌های {invalid} باعث پرتاب <code>Error</code> می‌شوند. {mobile}
    </>
  ),
  cardDigits: typeError,
  resolveCardBank: typeError,
  bankTitle: (
    <>
      قبل از فراخوانی تابع، مطمئن شوید که بانک پیدا شده است. {missing} باعث پرتاب{' '}
      <code>TypeError</code> می‌شوند. برای {containers} خروجی <code>undefined</code> است.
    </>
  ),
  verifyCardNumber: (
    <>
      برای {missing} خروجی <code>undefined</code> است. برای {containers} تابع <code>false</code>{' '}
      برمی‌گرداند.
    </>
  ),
};
