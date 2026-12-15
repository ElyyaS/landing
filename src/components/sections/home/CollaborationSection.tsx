"use client";

import { AlertCircle, ArrowUpLeft, Handshake } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

type FormValues = {
  name: string;
  phone: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubjectItem =
  | string
  | {
      id?: string | number;
      title?: string;
      name?: string;
      value?: string;
    };

type ApiResponse = {
  message?: string;
  detail?: string;
  subjects?: SubjectItem[];
  data?:
    | SubjectItem[]
    | {
        subjects?: SubjectItem[];
      };
};

type Status = "idle" | "loading" | "success" | "error";

const API_BASE = "https://core.besat-r.ir/core/landing";

const SUBJECTS_URL = `${API_BASE}/connect-us`;
const SUBMIT_URL = `${API_BASE}/connect-us-list`;

const DEFAULT_SUBJECTS = [
  "همکاری آموزشی",
  "همکاری تخصصی",
  "همکاری سازمانی",
  "سایر پیشنهادها",
];

const initialValues: FormValues = {
  name: "",
  phone: "",
  subject: "",
  message: "",
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  const name = values.name.trim();
  const phone = values.phone.replace(/[\s-]/g, "");

  if (name.length < 3) {
    errors.name = "نام و نام خانوادگی را وارد کنید.";
  }

  if (!/^((\+98|0098|98|0)?9\d{9}|0\d{10})$/.test(phone)) {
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

function extractSubjects(result: ApiResponse): string[] {
  let items: SubjectItem[] = [];

  if (Array.isArray(result)) {
    items = result as SubjectItem[];
  } else if (Array.isArray(result.subjects)) {
    items = result.subjects;
  } else if (Array.isArray(result.data)) {
    items = result.data;
  } else if (
    result.data &&
    !Array.isArray(result.data) &&
    Array.isArray(result.data.subjects)
  ) {
    items = result.data.subjects;
  }

  return items
    .map((item) => {
      if (typeof item === "string") return item;

      return item.title ?? item.name ?? item.value ?? "";
    })
    .map((item) => item.trim())
    .filter(Boolean);
}

async function readResponse(response: Response): Promise<ApiResponse | null> {
  const contentType = response.headers.get("content-type") ?? "";

  if (!contentType.includes("application/json")) {
    return null;
  }

  return response.json().catch(() => null);
}

function getErrorMessage(result: ApiResponse | null, fallback: string) {
  return result?.message || result?.detail || fallback;
}

export function CollaborationSection() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [subjects, setSubjects] = useState(DEFAULT_SUBJECTS);
  const [status, setStatus] = useState<Status>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadSubjects() {
      try {
        const response = await fetch(SUBJECTS_URL, {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
          signal: controller.signal,
          cache: "no-store",
        });

        const result = await readResponse(response);

        if (!response.ok) {
          throw new Error(
            getErrorMessage(result, "دریافت موضوعات همکاری ناموفق بود."),
          );
        }

        if (!result) {
          throw new Error("پاسخ سرور معتبر نیست.");
        }

        const receivedSubjects = extractSubjects(result);

        if (receivedSubjects.length > 0) {
          setSubjects(receivedSubjects);
        }
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        console.error("Collaboration subjects API:", error);
      }
    }

    loadSubjects();

    return () => controller.abort();
  }, []);

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => ({
      ...current,
      [field]: undefined,
    }));

    setStatus("idle");
    setStatusMessage("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (status === "loading") return;

    const nextErrors = validate(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("idle");
      setStatusMessage("");
      return;
    }

    setErrors({});
    setStatus("loading");
    setStatusMessage("");

    try {
      const response = await fetch(SUBMIT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          phone: values.phone.trim(),
          subject: values.subject,
          message: values.message.trim(),
        }),
      });

      const result = await readResponse(response);

      if (!response.ok) {
        throw new Error(
          getErrorMessage(
            result,
            "ارسال درخواست انجام نشد. لطفاً دوباره تلاش کنید.",
          ),
        );
      }

      setStatus("success");
      setStatusMessage(
        getErrorMessage(result, "درخواست همکاری شما با موفقیت ارسال شد."),
      );

      setValues(initialValues);
    } catch (error) {
      console.error("Collaboration submit API:", error);

      setStatus("error");
      setStatusMessage(
        error instanceof Error ? error.message : "ارتباط با سرور برقرار نشد.",
      );
    }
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
              <Handshake
                className="size-16 max-[640px]:size-8"
                strokeWidth={1.5}
              />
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
              disabled={status === "loading"}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand px-5 text-xs font-bold text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-60 max-[640px]:min-h-10"
            >
              {status === "loading" ? "در حال ارسال..." : "ارسال درخواست"}

              <ArrowUpLeft size={16} aria-hidden="true" />
            </button>
          </div>

          {(status === "success" || status === "error") && (
            <div
              className={`mt-4 flex items-start gap-2 rounded-xl border px-3 py-2.5 text-[10px] leading-6 ${
                status === "success"
                  ? "border-green-200 bg-green-50 text-green-800"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
              role="alert"
            >
              <AlertCircle
                className="mt-0.5 shrink-0"
                size={15}
                aria-hidden="true"
              />

              <span>{statusMessage}</span>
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
