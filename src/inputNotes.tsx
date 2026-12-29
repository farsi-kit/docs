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

const textOnly = <>ورودی باید رشته باشد. {typeError}</>;
const falsy = (
  <>
    برای {invalid} خروجی <code>false</code> است.
  </>
);
const nonEmpty = (
  <>
    ورودی خالی یا غیر رشته باعث پرتاب <code>Error</code> می‌شود.
  </>
);
const zero = (
  <>
    اگر عددی پیدا نشود یا ورودی رشته نباشد، خروجی <code>0</code> است.
  </>
);
const lookup = (
  <>
    برای {missing} خروجی <code>undefined</code> و برای {containers} خروجی <code>null</code> است.
  </>
);
const optional = (
  <>
    برای {missing} خروجی <code>undefined</code> است. برای {containers} تابع <code>false</code>{' '}
    برمی‌گرداند.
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
  verifyCardNumber: optional,
  digitsArToEn: onlyText,
  digitsEnToAr: <>ورودی باید رشته یا عدد باشد. {typeError}</>,
  digitsFaToAr: onlyText,
  removeCommas: onlyText,
  wordsToNumber: (
    <>
      برای ورودی خالی و {missing} خروجی رشتهٔ خالی است. کلمه‌های ناشناخته نادیده گرفته می‌شوند. فاصلهٔ
      اضافه ممکن است بدون پرتاب خطا به <code>NaN</code> منجر شود. {containers} باعث پرتاب{' '}
      <code>TypeError</code> می‌شوند.
    </>
  ),
  moneyWordsToNumber: zero,
  tomansWordsToNumber: zero,
  rialsWordsToNumber: zero,
  addOrdinalSuffix: textOnly,
  removeOrdinalSuffix: (
    <>
      «م» پایانی هر کلمه‌ای حذف می‌شود. {containers} باعث پرتاب <code>TypeError</code> می‌شوند. تابع{' '}
      {missing} را بدون تغییر برمی‌گرداند.
    </>
  ),
  cleanText: text,
  halfSpace: textOnly,
  slugify: nonEmpty,
  urlFix: (
    <>
      نشانی خراب مثل <code>%E0%A4%A</code> باعث پرتاب <code>URIError</code> می‌شود. برای {missing}{' '}
      خروجی <code>undefined</code> است.
    </>
  ),
  isPersian: textOnly,
  hasPersian: falsy,
  isArabic: textOnly,
  hasArabic: falsy,
  autoArabicToPersian: <>اگر حرف عربی پیدا نشود، تابع خود ورودی را برمی‌گرداند.</>,
  analyzeText: nonEmpty,
  getTextSummary: nonEmpty,
  getTextComplexity: nonEmpty,
  getTextSentiment: nonEmpty,
  getTextKeywords: nonEmpty,
  getBankNameFromCardNumber: lookup,
  extractCardNumber: <>اگر کارت معتبری پیدا نشود یا ورودی رشته نباشد، خروجی آرایهٔ خالی است.</>,
  isShebaValid: <>فاصله‌ها را حذف کنید. {typeError}</>,
  getShebaInfo: (
    <>
      برای شبای نامعتبر خروجی <code>null</code> است. {typeError}
    </>
  ),
  verifyIranianNationalId: falsy,
  verifyIranianLegalId: (
    <>
      تابع فقط ۱۱ نویسهٔ اول را می‌خواند. در فرم، طول و رقمی بودن کل ورودی را هم بررسی کنید.{' '}
      {optional}
    </>
  ),
  getPlaceByIranNationalId: lookup,
  timeAgo: (
    <>
      قالب باید <code dir="ltr">yyyy/mm/dd hh:mm:ss</code> باشد. قالب نادرست باعث پرتاب{' '}
      <code>TypeError</code> می‌شود.
    </>
  ),
  standardizeFaDateTime: textOnly,
  checkFormatDateTime: falsy,
  findCapitalByProvince: <>نام استان ناشناخته باعث پرتاب خطا می‌شود. کلمهٔ «استان» را ننویسید.</>,
  getNumberPlateInfo: (
    <>اگر تعداد رقم‌ها ۷ یا ۸ نباشد، تابع خطا پرتاب می‌کند. رقم‌ها باید لاتین باشند.</>
  ),
};
