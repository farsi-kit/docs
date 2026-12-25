'use client';
import { resolveCardBank } from 'farsi-kit/banking';
import { useId, useState } from 'react';
import { bankLogos } from './bankLogos';
import {
  type Demo,
  evaluateExample,
  examples,
  formatValue,
  type Group,
  groups,
  groupTitles,
  optionOf,
} from './examples';
import { inputNotes } from './inputNotes';

function CopyCode({ code }: { code: string }) {
  const [status, setStatus] = useState<'ready' | 'copied' | 'manual'>('ready');
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus('copied');
    } catch {
      setStatus('manual');
    }
  }
  return (
    <div className="snippet">
      <div className="lab-row">
        <span>فراخوانی تابع</span>
        <button type="button" className="copy" onClick={copy} aria-live="polite">
          <svg
            aria-hidden="true"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            {status === 'copied' ? (
              <path d="m4 12 5 5L20 6" />
            ) : (
              <>
                <rect x="8" y="8" width="13" height="13" rx="2" />
                <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1" />
              </>
            )}
          </svg>
          {status === 'copied' ? 'کپی شد' : 'کپی کد'}
        </button>
      </div>
      <button className="call" type="button" dir="ltr" title="کپی فراخوانی تابع" onClick={copy}>
        <code>{code}</code>
      </button>
      {status === 'manual' && (
        <label>
          مرورگر اجازهٔ کپی نداد. کد زیر را انتخاب و کپی کنید.
          <textarea
            dir="ltr"
            readOnly
            value={code}
            onFocus={(event) => event.currentTarget.select()}
          />
        </label>
      )}
    </div>
  );
}

export function Playground({ group }: { group?: Group }) {
  const id = useId();
  const [active, select] = useState<Demo>(group ? groups[group][0] : 'digitsEnToFa');
  const [input, update] = useState(examples[active].sample);
  const [alternate, toggle] = useState(false);
  const demo = examples[active];
  const { code, value, thrown } = evaluateExample(active, input, alternate);
  const { type, text } = formatValue(value);
  const option = optionOf(active);
  const prefix = active === 'resolveCardBank' || active === 'bankTitle';
  const bank = prefix && input ? resolveCardBank(input) : null;
  const sections = group ? [group] : (Object.keys(groups) as Group[]);
  function change(name: Demo) {
    select(name);
    update(examples[name].sample);
    toggle(false);
  }
  return (
    <section className="not-prose lab" aria-label="آزمایش توابع">
      <div className="lab-head">
        <label htmlFor={`${id}-fn`}>انتخاب تابع</label>
        <div className="chooser">
          <select
            id={`${id}-fn`}
            dir="ltr"
            value={active}
            onChange={(e) => change(e.target.value as Demo)}
          >
            {sections.map((section) => {
              const items = groups[section].map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ));
              return group ? (
                items
              ) : (
                <optgroup key={section} label={groupTitles[section]}>
                  {items}
                </optgroup>
              );
            })}
          </select>
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="m3.5 6 4.5 4 4.5-4" />
          </svg>
        </div>
      </div>
      <div className="lab-body">
        <p className="lab-hint">{demo.hint}</p>
        <p className="lab-warning" id={`${id}-note`}>
          {inputNotes[active]}
        </p>
        <div className="lab-row">
          <label htmlFor={id}>
            {prefix ? 'پیش‌شمارهٔ کارت' : 'ورودی'} <small>string</small>
          </label>

          <button className="reset" type="button" onClick={() => change(active)}>
            بازنشانی
          </button>
        </div>
        <input
          id={id}
          autoComplete="off"
          maxLength={prefix ? 8 : 160}
          spellCheck={false}
          value={input}
          aria-describedby={`${id}-note`}
          placeholder="مقدار را وارد کنید"
          dir="auto"
          onChange={(event) => update(event.currentTarget.value)}
        />
        {option && (
          <label className="option">
            <input
              type="checkbox"
              checked={alternate}
              onChange={(e) => toggle(e.currentTarget.checked)}
            />
            {option.label}
          </label>
        )}
        <CopyCode code={code} key={code} />
        <div className="result" aria-live="polite">
          <div className="lab-row">
            <span>
              {thrown ? 'خطای پرتاب‌شده' : value instanceof Error ? 'خطای برگشتی' : 'خروجی'}{' '}
              <small dir="ltr">{thrown ? `throw ${type}` : type}</small>
            </span>
            {bank && bankLogos[bank.bankId] && (
              <span className="issuer">
                <img width="22" height="22" src={bankLogos[bank.bankId]} alt="" />
                {bank.title}
              </span>
            )}
          </div>
          <pre dir="ltr" className={value instanceof Error ? 'failure' : undefined}>
            <code>{text}</code>
          </pre>
          {thrown && (
            <span className="lab-note">
              این ورودی باعث پرتاب خطا می‌شود. اگر خطا را نگیرید، اجرای این بخش متوقف می‌شود و ممکن
              است برنامه کرش کند. برای مدیریت خطا، فراخوانی تابع را داخل{' '}
              <a href="/errors">
                <code>try/catch</code>
              </a>{' '}
              قرار دهید.
            </span>
          )}
          {!thrown && value instanceof Error && (
            <span className="lab-note">
              تابع این خطا را برگردانده است، پس <code>catch</code> اجرا نمی‌شود. قبل از نمایش نتیجه،
              آن را با <code>instanceof TypeError</code> بررسی کنید.
            </span>
          )}
          {value === '' && (
            <span className="lab-note">
              {input === ''
                ? 'ورودی خالی است و تابع یک رشتهٔ خالی برگردانده.'
                : 'پس از پردازش، یک رشتهٔ خالی برگشت.'}
            </span>
          )}
          {active === 'numberToWords' && input.trim() === '' && (
            <span className="lab-note">این تابع رشتهٔ خالی را صفر در نظر می‌گیرد.</span>
          )}
          {value === null && <span className="lab-note">برای این ورودی اطلاعاتی پیدا نشد.</span>}
        </div>
      </div>
    </section>
  );
}
