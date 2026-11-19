"use client";

import { AlertCircle, ArrowUpLeft, Handshake } from "lucide-react";
import { FormEvent, useState } from "react";

type FormValues = {
  name: string;
  phone: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  phone: "",
  subject: "",
  message: "",
};

const subjects = [
  "همکاری آموزشی",
  "همکاری تخصصی",
  "همکاری سازمانی",
  "سایر پیشنهادها",
];

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const normalizedPhone = values.phone.replace(/[\s-]/g, "");

  if (values.name.trim().length < 3) {
    errors.name = "نام و نام خانوادگی را وارد کنید.";
  }

  if (!/^((\+98|0098|98|0)?9\d{9}|0\d{10})$/.test(normalizedPhone)) {
    errors.phone = "شماره تماس معتبر نیست.";
  }

  if (!values.subject) {
    errors.subject = "موضوع همکاری را انتخاب کنید.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "لطفاً پیشنهادتان را کمی کامل‌تر توضیح دهید.";
  }

  return errors;
}

export function CollaborationSection() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "unavailable">("idle");

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus("idle");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("idle");
      return;
    }

    // There is currently no real submission endpoint in this project. Keep
    // the UI honest instead of presenting a fabricated success state.
    setStatus("unavailable");
  };

  return (
    <section
      id="cooperation"
      data-scroll-section
      dir="rtl"
      aria-labelledby="cooperation-heading"
      className="box-border grid min-h-svh w-full content-center place-items-center border-t border-border/70 bg-background px-4 pt-16 pb-16 scroll-mt-0 max-[640px]:content-center max-[640px]:gap-5 max-[640px]:px-3 max-[640px]:pt-[var(--site-header-offset)] max-[640px]:pb-6 sm:px-6 sm:pt-20 sm:pb-20 lg:px-10 lg:pt-[clamp(7rem,9vw,9rem)] lg:pb-[clamp(2rem,3vw,3rem)]"
    >
      <div className="mx-auto grid w-full max-w-none gap-10 max-[640px]:gap-5 lg:grid-cols-[minmax(0,1.28fr)_minmax(0,0.72fr)] lg:items-start lg:gap-16">
        <div className="max-w-[430px] max-[640px]:max-w-none lg:order-2">
          <div className="max-[640px]:flex max-[640px]:min-w-0 max-[640px]:items-center max-[640px]:gap-2.5">
            <div className="inline-flex shrink-0 text-brand" aria-hidden="true">
              <Handshake className="size-16 max-[640px]:size-8" strokeWidth={1.5} />
            </div>

          <h2
            id="cooperation-heading"
            className="mt-4 min-w-0 max-w-[390px] text-[clamp(28px,4vw,48px)] font-extrabold leading-[1.45] tracking-[-1.4px] text-foreground max-[640px]:mt-0 max-[640px]:text-[clamp(24px,7vw,32px)] max-[640px]:leading-tight"
          >
            همکاری با ما
          </h2>
          </div>

          <p className="mt-5 max-w-[390px] text-base leading-[2.15] text-muted max-[640px]:mt-2 max-[640px]:text-[12px] max-[640px]:leading-[1.8]">
            اگر زمینه‌ای برای همکاری مشترک می‌بینید، خوشحال می‌شویم پیشنهادتان
            را با ما در میان بگذارید.
          </p>
        </div>

        <form
          className="relative w-full overflow-hidden rounded-[30px] border border-border/80 bg-surface/90 p-4 shadow-[0_24px_70px_var(--shadow-color)] backdrop-blur-xl max-[640px]:rounded-[20px] max-[640px]:p-2.5 sm:p-5 lg:order-1 lg:p-6"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="relative mb-5 flex items-end justify-between gap-4 border-b border-border/70 pb-5 max-[640px]:mb-3 max-[640px]:pb-3">
            <div className="min-w-0">
              <h3 className="text-xl font-extrabold text-foreground max-[640px]:text-base sm:text-2xl">
                درخواست همکاری
              </h3>
            </div>
            <Handshake
              className="size-6 shrink-0 text-brand sm:size-9"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2 max-[640px]:gap-2.5">
            <Field
              id="collaboration-name"
              label="نام و نام خانوادگی"
              value={values.name}
              error={errors.name}
              onChange={(value) => updateField("name", value)}
            />

            <Field
              id="collaboration-phone"
              label="شماره تماس"
              type="tel"
              dir="ltr"
              value={values.phone}
              error={errors.phone}
              onChange={(value) => updateField("phone", value)}
            />

            <div className="sm:col-span-2">
              <label
                htmlFor="collaboration-subject"
                className="mb-2 block text-[11px] font-semibold text-foreground max-[640px]:mb-1 max-[640px]:text-[10px]"
              >
                موضوع همکاری
              </label>
              <select
                id="collaboration-subject"
                value={values.subject}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={
                  errors.subject ? "collaboration-subject-error" : undefined
                }
                onChange={(event) => updateField("subject", event.target.value)}
                className="h-12 w-full rounded-xl border border-border bg-background px-4 text-xs text-foreground outline-none transition-[border-color,box-shadow] duration-200 focus:border-brand focus:ring-4 focus:ring-brand/10 max-[640px]:h-10 max-[640px]:px-3"
              >
                <option value="">موضوع را انتخاب کنید</option>
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
              {errors.subject && (
                <p
                  id="collaboration-subject-error"
                  className="mt-1.5 text-[10px] text-red-600"
                  role="alert"
                >
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="collaboration-message"
                className="mb-2 block text-[11px] font-semibold text-foreground max-[640px]:mb-1 max-[640px]:text-[10px]"
              >
                توضیحات یا پیشنهاد همکاری
              </label>
              <textarea
                id="collaboration-message"
                value={values.message}
                rows={5}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? "collaboration-message-error" : undefined
                }
                onChange={(event) => updateField("message", event.target.value)}
                className="w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-xs leading-7 text-foreground outline-none transition-[border-color,box-shadow] duration-200 focus:border-brand focus:ring-4 focus:ring-brand/10 max-[640px]:h-[88px] max-[640px]:min-h-0 max-[640px]:px-3 max-[640px]:py-2 max-[640px]:leading-6"
                placeholder="پیشنهاد شما دربارهٔ چه موضوعی است؟"
              />
              {errors.message && (
                <p
                  id="collaboration-message-error"
                  className="mt-1.5 text-[10px] text-red-600"
                  role="alert"
                >
                  {errors.message}
                </p>
              )}
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-end max-[640px]:mt-3 max-[640px]:gap-2.5 max-[640px]:pt-3">
            <button
              type="submit"
              className="inline-flex min-h-11 items-center justify gap-2 rounded-xl bg-brand px-5 text-xs font-bold text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus max-[640px]:min-h-10"
            >
              ارسال درخواست
              <ArrowUpLeft size={16} aria-hidden="true" />
            </button>
          </div>

          {status === "unavailable" && (
            <div
              className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-[10px] leading-6 text-amber-800"
              role="alert"
            >
              <AlertCircle
                className="mt-0.5 shrink-0"
                size={15}
                aria-hidden="true"
              />
              <span>
                سرویس ارسال آنلاین هنوز به این فرم متصل نشده است؛ ارسال موفقی
                ثبت نشده.
              </span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

type FieldProps = {
  id: string;
  label: string;
  value: string;
  error?: string;
  type?: "text" | "tel";
  dir?: "ltr" | "rtl";
  onChange: (value: string) => void;
};

function Field({
  id,
  label,
  value,
  error,
  type = "text",
  dir = "rtl",
  onChange,
}: FieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-[11px] font-semibold text-foreground max-[640px]:mb-1 max-[640px]:text-[10px]"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        dir={dir}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full rounded-xl border border-border bg-background px-4 text-xs text-foreground outline-none transition-[border-color,box-shadow] duration-200 focus:border-brand focus:ring-4 focus:ring-brand/10 max-[640px]:h-10 max-[640px]:px-3"
      />
      {error && (
        <p
          id={errorId}
          className="mt-1.5 text-[10px] text-red-600"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
