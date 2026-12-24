import * as kit from 'farsi-kit';

type Example = { sample: string; hint: string; run: (input: string, option: boolean) => unknown };
export const examples = {
  digitsEnToFa: {
    sample: 'سفارش 456',
    hint: 'رقم‌های لاتین را فارسی می‌کند. متن و فاصله‌ها سر جای خودشان می‌مانند.',
    run: kit.digitsEnToFa,
  },
  digitsFaToEn: {
    sample: '۰۹۱۲',
    hint: 'رقم‌های فارسی را لاتین می‌کند. صفر اول رشته حفظ می‌شود.',
    run: kit.digitsFaToEn,
  },
  digitsArToFa: {
    sample: '٤٥٦',
    hint: 'رقم‌های عربی ٤، ٥ و ٦ را به شکل فارسی ۴، ۵ و ۶ تبدیل می‌کند.',
    run: kit.digitsArToFa,
  },
  autoConvertDigitsToEN: {
    sample: 'کد ۴٥6',
    hint: 'هر دو گروه رقم فارسی و عربی را به لاتین تبدیل می‌کند.',
    run: kit.autoConvertDigitsToEN,
  },
  addCommas: {
    sample: '12500.60',
    hint: 'بین هر سه رقم بخش صحیح ویرگول می‌گذارد و صفر آخر اعشار را نگه می‌دارد.',
    run: kit.addCommas,
  },
  numberToWords: {
    sample: '24500',
    hint: 'عدد صحیح را به حروف می‌نویسد. برای دیدن نتیجهٔ یک عدد اعشاری، 1.5 را وارد کنید.',
    run: (s, ordinal) => kit.numberToWords(s, ordinal ? { ordinal } : undefined),
  },
  toPersianChars: {
    sample: 'كتاب علي',
    hint: 'حروف عربی ك و ي را به ک و ی تبدیل می‌کند. نیم‌فاصله باقی می‌ماند.',
    run: kit.toPersianChars,
  },
  normalizeText: {
    sample: 'سَلام   دنيا 12!!!',
    hint: 'متن را برای جست‌وجو یکدست می‌کند. اعراب، نیم‌فاصله و علامت‌های تکراری حذف می‌شوند.',
    run: kit.normalizeText,
  },
  isPhoneNumberValid: {
    sample: '+989120000000',
    hint: 'اگر قالب شماره و پیش‌شماره در فهرست باشند، خروجی true است.',
    run: kit.isPhoneNumberValid,
  },
  getPhoneNumberPrefix: {
    sample: '00989120000000',
    hint: 'سه رقم اول موبایل را پس از حذف کد کشور می‌خواند، حتی اگر اپراتور شناخته‌شده نباشد.',
    run: kit.getPhoneNumberPrefix,
  },
  phoneNumberDetail: {
    sample: '09120000000',
    hint: 'اطلاعات تخصیص پیش‌شماره را نشان می‌دهد. برای مقایسه، 0912 ابتدای نمونه را به 0904 تغییر دهید.',
    run: kit.phoneNumberDetail,
  },
  phoneNumberNormalizer: {
    sample: '09120000000',
    hint: 'پیشوند شمارهٔ معتبر را به 0 یا ‎+98 تغییر می‌دهد. برای دیدن خطا، یک رقم از انتهای شماره پاک کنید.',
    run: (s, local) => kit.phoneNumberNormalizer(s, local ? '0' : '+98'),
  },
  cardDigits: {
    sample: '۶۲١۹-۸۶ ۱۸',
    hint: 'فاصله و خط تیره را حذف و ارقام را لاتین می‌کند. فقط از دادهٔ نمونه استفاده کنید.',
    run: kit.cardDigits,
  },
  resolveCardBank: {
    sample: '62198618',
    hint: 'دو رقم آخر نمونه را پاک کنید تا تفاوت تشخیص بانک با ۶ و ۸ رقم را ببینید.',
    run: kit.resolveCardBank,
  },
  bankTitle: {
    sample: '62198618',
    hint: 'در این مثال، ابتدا بانک را با پیش‌شماره پیدا می‌کنیم و سپس شیء بانک را به تابع می‌دهیم تا نامش را به زبان انتخابی برگرداند.',
    run: (s, fa) => {
      const bank = kit.resolveCardBank(s);
      return bank ? kit.bankTitle(bank, fa ? 'fa' : 'en') : null;
    },
  },
  verifyCardNumber: {
    sample: '0000000000000000',
    hint: 'فقط از شمارهٔ ساختگی استفاده کنید. طول، پیش‌شماره و رقم کنترل بررسی می‌شوند.',
    run: kit.verifyCardNumber,
  },
} satisfies Record<keyof typeof kit, Example>;

export type Demo = keyof typeof examples;
export const groups = {
  digits: ['digitsEnToFa', 'digitsFaToEn', 'digitsArToFa', 'autoConvertDigitsToEN'],
  numbers: ['addCommas', 'numberToWords'],
  text: ['toPersianChars', 'normalizeText'],
  phone: [
    'isPhoneNumberValid',
    'getPhoneNumberPrefix',
    'phoneNumberDetail',
    'phoneNumberNormalizer',
  ],
  banking: ['resolveCardBank', 'cardDigits', 'bankTitle', 'verifyCardNumber'],
} as const satisfies Record<string, readonly Demo[]>;
export type Group = keyof typeof groups;
export const allFunctions = Object.values(groups).flat();

function call(name: Demo, input: string, alternate: boolean) {
  const argument = JSON.stringify(input);
  if (name === 'phoneNumberNormalizer')
    return `phoneNumberNormalizer(${argument}, "${alternate ? '0' : '+98'}")`;
  if (name === 'numberToWords' && alternate) return `numberToWords(${argument}, { ordinal: true })`;
  if (name === 'bankTitle')
    return `const bank = resolveCardBank(${argument});\nbank ? bankTitle(bank, "${alternate ? 'fa' : 'en'}") : null`;
  return `${name}(${argument})`;
}

export function evaluateExample(name: Demo, input: string, alternate = false) {
  const code = call(name, input, alternate);
  try {
    const value = examples[name].run(input, alternate);
    return { code, value, thrown: false };
  } catch (error) {
    return { code, value: error, thrown: true };
  }
}

export function formatValue(value: unknown) {
  if (value instanceof Error)
    return { type: value instanceof TypeError ? 'TypeError' : 'Error', text: value.message };
  if (value === undefined) return { type: 'undefined', text: 'undefined' };
  if (value === null) return { type: 'null', text: 'null' };
  const type =
    typeof value === 'object' ? ('bankId' in value ? 'CardBank' : 'OperatorModel') : typeof value;
  return { type, text: JSON.stringify(value, null, 2) };
}
