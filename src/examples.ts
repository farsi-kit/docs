import * as kit from 'farsi-kit';

type Example = {
  sample: string;
  hint: string;
  run: (input: string, option: boolean) => unknown;
  /** A checkbox that changes the arguments after the input. */
  option?: { label: string; on: string; off?: string };
};
/** A fixed date keeps the server and browser output identical. */
const since = '2026-12-25T09:30:00Z';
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
  digitsArToEn: {
    sample: '٤٥٦',
    hint: 'رقم‌های عربی را لاتین می‌کند. رقم فارسی تغییر نمی‌کند.',
    run: kit.digitsArToEn,
  },
  digitsEnToAr: {
    sample: '456',
    hint: 'رقم‌های لاتین را عربی می‌کند.',
    run: kit.digitsEnToAr,
  },
  digitsFaToAr: {
    sample: '۴۵۶',
    hint: 'رقم‌های فارسی را عربی می‌کند.',
    run: kit.digitsFaToAr,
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
    option: { label: 'عدد ترتیبی', on: '{ ordinal: true }' },
  },
  removeCommas: {
    sample: '30,000,000',
    hint: 'ویرگول‌ها را حذف می‌کند و یک عدد برمی‌گرداند. رقم‌ها باید لاتین باشند.',
    run: kit.removeCommas,
  },
  wordsToNumber: {
    sample: 'منفی سه هزار و دویست',
    hint: 'عبارت فارسی را به عدد تبدیل می‌کند. برای دیدن اصلاح املا، «بنجاه» را وارد و گزینه را فعال کنید.',
    run: (s, fuzzy) => (fuzzy ? kit.wordsToNumber(s, { fuzzy }) : kit.wordsToNumber(s)),
    option: { label: 'اصلاح غلط املایی', on: '{ fuzzy: true }' },
  },
  moneyWordsToNumber: {
    sample: 'صد تومن',
    hint: 'در گفتار «صد تومن» یعنی صد هزار تومان. برای خواندن دقیق عدد، گزینه را فعال کنید.',
    run: (s, formal) => kit.moneyWordsToNumber(s, formal ? { formal } : undefined),
    option: { label: 'خواندن رسمی', on: '{ formal: true }' },
  },
  tomansWordsToNumber: {
    sample: 'پنجاه',
    hint: 'مبلغ را به تومان در نظر می‌گیرد، حتی اگر واحد نوشته نشده باشد.',
    run: (s, to) => kit.tomansWordsToNumber(s, to ? { to: 'rial' } : undefined),
    option: { label: 'خروجی به ریال', on: "{ to: 'rial' }" },
  },
  rialsWordsToNumber: {
    sample: 'یک میلیون',
    hint: 'مبلغ را به ریال در نظر می‌گیرد، حتی اگر واحد نوشته نشده باشد.',
    run: (s, to) => kit.rialsWordsToNumber(s, to ? { to: 'toman' } : undefined),
    option: { label: 'خروجی به تومان', on: "{ to: 'toman' }" },
  },
  addOrdinalSuffix: {
    sample: 'چهل و سه',
    hint: 'پسوند ترتیبی را اضافه می‌کند. «سی» را هم امتحان کنید.',
    run: kit.addOrdinalSuffix,
  },
  removeOrdinalSuffix: {
    sample: 'چهل و سوم',
    hint: 'پسوند ترتیبی را حذف می‌کند.',
    run: kit.removeOrdinalSuffix,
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
  cleanText: {
    sample: 'می‌رَوم   12!!!',
    hint: 'اعراب، فاصلهٔ اضافه و علامت تکراری را حذف می‌کند. نیم‌فاصله باقی می‌ماند.',
    run: kit.cleanText,
  },
  halfSpace: {
    sample: 'خانه ها بزرگ تر می شوند',
    hint: 'پیشوند، پسوند و کلمه‌های مرکب را به هم وصل می‌کند.',
    run: kit.halfSpace,
  },
  slugify: {
    sample: 'آموزش React، قسمت 2',
    hint: 'از عنوان، اسلاگ می‌سازد. حروف فارسی باقی می‌مانند.',
    run: (s, ascii) => kit.slugify(s, ascii ? { preserveNumbers: false } : undefined),
    option: { label: 'ارقام لاتین', on: '{ preserveNumbers: false }' },
  },
  urlFix: {
    sample: '/wiki/%D8%AF%DB%8C%D8%A7%DA%A9%D9%88',
    hint: 'نشانی کدشده را به متن فارسی خوانا تبدیل می‌کند.',
    run: (s) => kit.urlFix(s),
  },
  isPersian: {
    sample: 'سلام دنیا',
    hint: 'اگر همهٔ متن فارسی باشد، خروجی true است. «مسئول» را با گزینه و بدون آن امتحان کنید.',
    run: (s, complex) => (complex ? kit.isPersian(s, true) : kit.isPersian(s)),
    option: { label: 'پذیرفتن حروفی مثل ئ', on: 'true' },
  },
  hasPersian: {
    sample: 'سلام world',
    hint: 'وجود یک نویسهٔ فارسی در متن کافی است.',
    run: (s) => kit.hasPersian(s),
  },
  isArabic: {
    sample: 'هل هذا نص فارسي؟',
    hint: 'اگر متن حرفی مثل ي یا ك داشته باشد و حرف لاتین نداشته باشد، خروجی true است.',
    run: (s) => kit.isArabic(s),
  },
  hasArabic: {
    sample: 'hello علي',
    hint: 'وجود یک حرف مخصوص عربی را در متن بررسی می‌کند.',
    run: kit.hasArabic,
  },
  autoArabicToPersian: {
    sample: 'علي',
    hint: 'فقط وقتی حرف عربی پیدا شود، متن را تبدیل می‌کند.',
    run: kit.autoArabicToPersian,
  },
  analyzeText: {
    sample: 'این محصول عالی است. خیلی خوب کار می‌کند!',
    hint: 'آمار، زبان، احساس و سبک متن را با فهرست کلمات تخمین می‌زند.',
    run: (s) => kit.analyzeText(s),
  },
  getTextSummary: {
    sample: 'این محصول عالی است. خیلی خوب کار می‌کند!',
    hint: 'نتیجهٔ تحلیل را در چند جملهٔ فارسی خلاصه می‌کند.',
    run: kit.getTextSummary,
  },
  getTextComplexity: {
    sample: 'سلام. حال شما خوب است؟',
    hint: 'پیچیدگی را از طول جمله و کلمه تخمین می‌زند.',
    run: kit.getTextComplexity,
  },
  getTextSentiment: {
    sample: 'این محصول عالی است',
    hint: 'احساس متن را مثبت، منفی یا خنثی اعلام می‌کند.',
    run: kit.getTextSentiment,
  },
  getTextKeywords: {
    sample: 'کتاب خوب با کتاب تازه',
    hint: 'تا پنج کلمهٔ پرتکرار را برمی‌گرداند.',
    run: (s) => kit.getTextKeywords(s),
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
    option: { label: 'پیشوند داخلی 0', on: '"0"', off: '"+98"' },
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
    option: { label: 'عنوان فارسی', on: '"fa"', off: '"en"' },
  },
  verifyCardNumber: {
    sample: '0000000000000000',
    hint: 'فقط از شمارهٔ ساختگی استفاده کنید. طول، پیش‌شماره و رقم کنترل بررسی می‌شوند.',
    run: kit.verifyCardNumber,
  },
  getBankNameFromCardNumber: {
    sample: '636214',
    hint: 'نام تاریخی بانک را از شش رقم اول می‌دهد. نام بانک ادغام‌شده تغییر نمی‌کند.',
    run: kit.getBankNameFromCardNumber,
  },
  extractCardNumber: {
    sample: 'کارت: ۶۰۳۷-۷۰۱۶-۸۹۰۹-۵۴۴۳',
    hint: 'شمارهٔ کارت معتبر را از متن استخراج می‌کند.',
    run: (s) => kit.extractCardNumber(s),
  },
  isShebaValid: {
    sample: 'IR820540102680020817909002',
    hint: 'طول و رقم‌های کنترل شبا را بررسی می‌کند. پیشوند IR اختیاری است.',
    run: kit.isShebaValid,
  },
  getShebaInfo: {
    sample: 'IR820540102680020817909002',
    hint: 'بانک و در صورت امکان شماره‌حساب را می‌دهد. پیشوند IR الزامی است.',
    run: kit.getShebaInfo,
  },
  verifyIranianNationalId: {
    sample: '0499370899',
    hint: 'رقم کنترل کد ملی را بررسی می‌کند. یک رقم را عوض کنید تا نتیجه تغییر کند.',
    run: (s, checkPrefix) =>
      kit.verifyIranianNationalId(s, checkPrefix ? { checkPrefix } : undefined),
    option: { label: 'بررسی کد شهر', on: '{ checkPrefix: true }' },
  },
  verifyIranianLegalId: {
    sample: '10380284790',
    hint: 'رقم کنترل شناسهٔ ملی شرکت را بررسی می‌کند.',
    run: kit.verifyIranianLegalId,
  },
  getPlaceByIranNationalId: {
    sample: '2540201288',
    hint: 'شهر و استان محل صدور را از سه رقم اول پیدا می‌کند.',
    run: kit.getPlaceByIranNationalId,
  },
  timeAgo: {
    sample: '1405/10/04 12:57:00',
    hint: 'تاریخ جلالی را با ساعت ۱۳ روز چهارم دی ۱۴۰۵ به وقت تهران مقایسه می‌کند.',
    run: (s) => kit.timeAgo(s, new Date(since)),
  },
  standardizeFaDateTime: {
    sample: '۱۴۰۵/۱۰/۴, ۹:۵:۰',
    hint: 'تاریخ فارسی را به قالبی تبدیل می‌کند که timeAgo می‌پذیرد.',
    run: kit.standardizeFaDateTime,
  },
  checkFormatDateTime: {
    sample: '1405/10/04 13:00:00',
    hint: 'فقط قالب را بررسی می‌کند، نه درستی روز و ماه را.',
    run: kit.checkFormatDateTime,
  },
  findCapitalByProvince: {
    sample: 'خراسان رضوی',
    hint: 'مرکز استان را پیدا می‌کند. نام ناشناخته باعث پرتاب خطا می‌شود.',
    run: kit.findCapitalByProvince,
  },
  getNumberPlateInfo: {
    sample: '12ب14547',
    hint: 'استان و کاربری پلاک را می‌دهد. برای موتورسیکلت، 12145478 را وارد کنید.',
    run: kit.getNumberPlateInfo,
  },
} satisfies Partial<Record<keyof typeof kit, Example>>;

export type Demo = keyof typeof examples;
export const groups = {
  digits: [
    'digitsEnToFa',
    'digitsFaToEn',
    'digitsArToFa',
    'digitsArToEn',
    'digitsEnToAr',
    'digitsFaToAr',
    'autoConvertDigitsToEN',
  ],
  numbers: [
    'addCommas',
    'removeCommas',
    'numberToWords',
    'wordsToNumber',
    'moneyWordsToNumber',
    'tomansWordsToNumber',
    'rialsWordsToNumber',
    'addOrdinalSuffix',
    'removeOrdinalSuffix',
  ],
  text: [
    'toPersianChars',
    'cleanText',
    'normalizeText',
    'halfSpace',
    'slugify',
    'urlFix',
    'isPersian',
    'hasPersian',
    'isArabic',
    'hasArabic',
    'autoArabicToPersian',
    'analyzeText',
    'getTextSummary',
    'getTextComplexity',
    'getTextSentiment',
    'getTextKeywords',
  ],
  phone: [
    'isPhoneNumberValid',
    'getPhoneNumberPrefix',
    'phoneNumberDetail',
    'phoneNumberNormalizer',
  ],
  banking: [
    'resolveCardBank',
    'cardDigits',
    'bankTitle',
    'verifyCardNumber',
    'getBankNameFromCardNumber',
    'extractCardNumber',
    'isShebaValid',
    'getShebaInfo',
  ],
  identity: ['verifyIranianNationalId', 'verifyIranianLegalId', 'getPlaceByIranNationalId'],
  time: ['timeAgo', 'standardizeFaDateTime', 'checkFormatDateTime'],
  geography: ['findCapitalByProvince'],
  vehicle: ['getNumberPlateInfo'],
} as const satisfies Record<string, readonly Demo[]>;
export type Group = keyof typeof groups;
export const groupTitles: Record<Group, string> = {
  digits: 'ارقام',
  numbers: 'عددها',
  text: 'متن',
  phone: 'موبایل',
  banking: 'کارت و شبا',
  identity: 'کد ملی',
  time: 'زمان',
  geography: 'استان‌ها',
  vehicle: 'پلاک',
};
export const allFunctions: Demo[] = Object.values(groups).flat();

export function optionOf(name: Demo): Example['option'] {
  const example: Example = examples[name];
  return example.option;
}

function call(name: Demo, input: string, alternate: boolean) {
  const argument = JSON.stringify(input);
  const option = optionOf(name);
  const extra = alternate ? option?.on : option?.off;
  if (name === 'bankTitle')
    return `const bank = resolveCardBank(${argument});\nbank ? bankTitle(bank, ${extra}) : null`;
  if (name === 'timeAgo') return `timeAgo(${argument}, new Date("${since}"))`;
  return `${name}(${[argument, extra].filter(Boolean).join(', ')})`;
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

function typeName(value: NonNullable<unknown>) {
  if (Array.isArray(value)) return 'array';
  if (typeof value !== 'object') return typeof value;
  if ('bankId' in value) return 'CardBank';
  return 'operator' in value ? 'OperatorModel' : 'object';
}

export function formatValue(value: unknown) {
  if (value instanceof Error)
    return { type: value instanceof TypeError ? 'TypeError' : 'Error', text: value.message };
  if (value === undefined) return { type: 'undefined', text: 'undefined' };
  if (value === null) return { type: 'null', text: 'null' };
  if (typeof value === 'number') return { type: 'number', text: String(value) };
  return { type: typeName(value), text: JSON.stringify(value, null, 2) };
}
