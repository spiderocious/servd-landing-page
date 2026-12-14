"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Calendar } from "@/components/demo/calendar";
import { DEMO_EVENT, type DemoEventDetail } from "@/components/demo/open-demo";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  emptyValues,
  labelOf,
  locationCounts,
  longDate,
  meetingModes,
  newRequestId,
  planOptions,
  restaurantTypes,
  stepWithError,
  submitDemoRequest,
  tableCounts,
  timeSlots,
  todayInLagos,
  toPayload,
  validateStep,
  type DemoErrors,
  type DemoValues,
} from "@/lib/demo-request";

const DONE = 3;

const heading = "text-[22px] leading-[1.25] font-medium tracking-[-0.03em] text-balance outline-none min-[521px]:text-[26px]";
const subtitle = "text-[15px] leading-[1.55] tracking-[-0.16px] text-ink-2";
const fieldLabel = "text-[14px] leading-[1.55] font-medium tracking-[-0.16px] text-ink";
const errorText = "text-[12.5px] leading-[1.55] tracking-[-0.16px] text-[#d0442b]";

const copy = [
  {
    title: "Book a free Servd demo",
    body: "A 30-minute walkthrough of QR ordering, kitchen screens and payouts, set up around your restaurant.",
  },
  { title: "Tell us about your restaurant", body: "So we can show you the parts that matter to you." },
  { title: "Pick a time", body: "All times are in Lagos time (WAT)." },
];

const problems = {
  failed: "We couldn't send your request. Check your connection and try again.",
  slot_taken: "That time has just been taken. Pick another one and try again.",
  rate_limited: "You've tried a few times in a row. Wait a few minutes, then try again.",
};

/** 16px on touch screens, because iOS zooms the page into anything smaller. */
const control =
  "min-h-[46px] w-full rounded-xl border border-line bg-panel px-3.5 text-[16px] text-ink transition-[border-color,box-shadow] duration-200 pointer-fine:text-[14px] placeholder:text-[#757575] focus:border-brand focus:shadow-[0_0_0_3px_rgba(107,143,242,0.3)] focus:outline-none aria-invalid:border-[#d0442b]";

type ControlProps = { id: string; "aria-invalid"?: true; "aria-describedby"?: string };

function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: (p: ControlProps) => ReactNode }) {
  const id = useId();
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className={fieldLabel}>
        {label} {hint && <span className="text-[11.7px] font-normal text-muted">{hint}</span>}
      </label>
      {children({ id, ...(error && { "aria-invalid": true, "aria-describedby": `${id}-error` }) })}
      {error && (
        <p id={`${id}-error`} className={errorText}>
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({
  label,
  error,
  placeholder,
  options,
  value,
  required,
  onChange,
}: {
  label: string;
  error?: string;
  placeholder?: string;
  options: { value: string; label: string }[];
  value: string;
  required?: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <Field label={label} error={error}>
      {(p) => (
        <span className="relative block">
          <select {...p} value={value} required={required} onChange={(e) => onChange(e.target.value)} className={cn(control, "cursor-pointer appearance-none pr-10")}>
            {placeholder && <option value="">{placeholder}</option>}
            {options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted">
            <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      )}
    </Field>
  );
}

/**
 * First field with a mouse. The heading on touch, so the keyboard doesn't jump up, and on the
 * calendar step, where a focus ring on a day looks like a day already chosen.
 */
function focusStep(root: HTMLElement | null) {
  if (!root) return;
  root.scrollTop = 0;
  const field = matchMedia("(pointer: fine)").matches && !root.querySelector("[data-day]") ? root.querySelector<HTMLElement>("input, select") : null;
  (field ?? root.querySelector<HTMLElement>("h2"))?.focus({ preventScroll: true });
}

/** Booking popup. Mounted once in the layout and opened with `openDemo()`. */
export function DemoDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const requestId = useRef("");
  const titleId = useId();
  const dayId = useId();

  const [today, setToday] = useState("");
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<DemoValues>(emptyValues);
  const [errors, setErrors] = useState<DemoErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | keyof typeof problems>("idle");

  const done = step === DONE;
  const sending = status === "sending";

  useEffect(() => {
    const onOpen = (e: Event) => {
      const el = dialog.current;
      if (!el || el.open) return;
      const { plan } = (e as CustomEvent<DemoEventDetail>).detail;
      flushSync(() => {
        setToday(todayInLagos());
        // Closing part-way keeps what was typed. A finished booking starts fresh.
        if (done) {
          setStep(0);
          setStatus("idle");
          requestId.current = "";
        }
        setValues((v) => {
          const base = done ? emptyValues : v;
          return plan ? { ...base, plan } : base;
        });
      });
      el.showModal();
      focusStep(body.current);
    };
    window.addEventListener(DEMO_EVENT, onOpen);
    return () => window.removeEventListener(DEMO_EVENT, onOpen);
  }, [done]);

  const goTo = (next: number, found: DemoErrors = {}) => {
    flushSync(() => {
      setStep(next);
      setErrors(found);
      setStatus("idle");
    });
    focusStep(body.current);
  };

  const set = (key: keyof DemoValues) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
    requestId.current = ""; // changed details are a new request; an unchanged retry keeps its id
    if (!sending) setStatus("idle");
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (done) return dialog.current?.close();

    const found = validateStep(step, values);
    if (Object.keys(found).length) {
      flushSync(() => setErrors(found));
      const target = found.date ? '[data-day][tabindex="0"]' : "[aria-invalid]";
      body.current?.querySelector<HTMLElement>(target)?.focus();
      return;
    }
    if (step < 2) return goTo(step + 1);

    requestId.current ||= newRequestId();
    setStatus("sending");
    const result = await submitDemoRequest(toPayload(values, requestId.current));
    if (result.status === "ok") return goTo(DONE);
    if (result.status === "invalid") {
      // Also covers a popup left open past midnight, when the chosen day is no longer bookable.
      setToday(todayInLagos());
      return goTo(stepWithError(result.errors), result.errors);
    }
    setStatus(result.status);
  };

  /** Click outside to close, for browsers without `closedby` (Safari). */
  const onDialogClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target !== e.currentTarget || "closedBy" in HTMLDialogElement.prototype) return;
    const r = e.currentTarget.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.currentTarget.close();
  };

  const summary = done
    ? [
        ["Restaurant", values.restaurant],
        ["Type", [labelOf(restaurantTypes, values.type), values.tables && `${labelOf(tableCounts, values.tables)} tables`].filter(Boolean).join(" · ")],
        ["When", `${longDate(values.date)}, ${labelOf(timeSlots, values.time)} WAT`],
        ["How", labelOf(meetingModes, values.mode)],
        ["Plan", labelOf(planOptions, values.plan) || "Not sure yet"],
      ]
    : [];

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onClick={onDialogClick}
      {...{ closedby: "any" }}
      className="demo-dialog m-auto max-h-[calc(100dvh-32px)] w-[min(560px,100%-32px)] max-w-none flex-col overflow-hidden rounded-3xl border border-line bg-panel p-0 text-ink shadow-[0_40px_80px_-30px_rgba(13,23,53,0.6)] open:flex"
    >
      <div className="flex shrink-0 items-center gap-3 px-6 pt-5">
        <Image src="/brand/servd-logo.svg" alt="Servd" width={104} height={24} className="h-[22px] w-auto" />
        {/* Read out with the heading instead, so it is hidden here. */}
        <span aria-hidden className="text-[13px] leading-[1.55] tracking-[-0.16px] text-muted">
          {done ? "All set" : `Step ${step + 1} of 3`}
        </span>
        <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className="ml-auto grid size-10 place-items-center rounded-full border border-line transition-colors hover:bg-soft">
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
            <path d="M2 2l10 10M12 2 2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div aria-hidden className="mx-6 mt-4 h-1 shrink-0 overflow-hidden rounded-full bg-soft">
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand to-brand-sky transition-[width] duration-500 ease-out-expo"
          style={{ width: `${Math.min(100, ((step + 1) / 3) * 100)}%` }}
        />
      </div>

      <form noValidate onSubmit={onSubmit} aria-labelledby={titleId} className="flex min-h-0 flex-col">
        <div ref={body} className="min-h-0 overflow-y-auto overscroll-contain p-6">
          <div key={step} className="flex animate-step-in flex-col gap-[18px]">
            {done ? (
              <div className="flex flex-col items-center gap-3 pt-3 pb-1 text-center">
                <span className="grid size-[72px] place-items-center rounded-full bg-positive-bg text-positive">
                  <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
                    <path d="M8 18l6 6 12-14" pathLength={1} className="animate-draw-check" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1} />
                  </svg>
                </span>
                <h2 id={titleId} tabIndex={-1} className={heading}>
                  Your demo request is in
                </h2>
                <p className={cn(subtitle, "max-w-full [overflow-wrap:anywhere]")}>
                  Thanks, {values.name.trim().split(/\s+/)[0]}. We&apos;ll confirm by email at {values.email.trim()} before the call.
                </p>
                <dl className="w-full rounded-2xl border border-line px-4 py-1.5 text-left text-[14px] leading-[1.55] tracking-[-0.16px]">
                  {summary.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4 border-b border-line py-2.5 last:border-0">
                      <dt className="text-ink-2">{label}</dt>
                      <dd className="min-w-0 text-right font-medium [overflow-wrap:anywhere]">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <h2 id={titleId} tabIndex={-1} className={heading}>
                  {copy[step].title}
                  <span className="sr-only">, step {step + 1} of 3</span>
                </h2>
                <p className={subtitle}>{copy[step].body}</p>
              </div>
            )}

            {step === 0 && (
              <>
                <div className="grid gap-[18px] min-[521px]:grid-cols-2 min-[521px]:gap-3">
                  <Field label="Your name" error={errors.name}>
                    {(p) => <input {...p} name="name" autoComplete="name" required maxLength={100} placeholder="Adaeze Okafor" value={values.name} onChange={(e) => set("name")(e.target.value)} className={control} />}
                  </Field>
                  <Field label="Restaurant name" error={errors.restaurant}>
                    {(p) => <input {...p} name="restaurant" autoComplete="organization" required maxLength={120} placeholder="Peppersoup Villa" value={values.restaurant} onChange={(e) => set("restaurant")(e.target.value)} className={control} />}
                  </Field>
                </div>
                <Field label="Work email" error={errors.email}>
                  {(p) => <input {...p} name="email" type="email" autoComplete="email" autoCapitalize="none" spellCheck={false} required maxLength={254} placeholder="you@restaurant.com" value={values.email} onChange={(e) => set("email")(e.target.value)} className={control} />}
                </Field>
                <Field label="Phone number" hint="(optional, for WhatsApp reminders)" error={errors.phone}>
                  {(p) => <input {...p} name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="0803 000 0000" value={values.phone} onChange={(e) => set("phone")(e.target.value)} className={control} />}
                </Field>
              </>
            )}

            {step === 1 && (
              <div className="grid gap-[18px] min-[521px]:grid-cols-2 min-[521px]:gap-x-3">
                <SelectField label="What kind of place is it?" placeholder="Select one" options={restaurantTypes} required value={values.type} onChange={set("type")} error={errors.type} />
                <SelectField label="How many tables?" placeholder="Select one" options={tableCounts} value={values.tables} onChange={set("tables")} />
                <SelectField label="Locations" options={locationCounts} value={values.locations} onChange={set("locations")} />
                <SelectField label="Plan you're looking at" placeholder="Not sure yet" options={planOptions} value={values.plan} onChange={set("plan")} />
              </div>
            )}

            {step === 2 && (
              <>
                <div className="flex flex-col gap-2">
                  <span id={dayId} className={fieldLabel}>
                    Day
                  </span>
                  <Calendar today={today} value={values.date} onChange={set("date")} labelledBy={dayId} errorId={errors.date && `${dayId}-error`} />
                  {errors.date && (
                    <p id={`${dayId}-error`} className={errorText}>
                      {errors.date}
                    </p>
                  )}
                </div>
                <div className="grid gap-[18px] min-[521px]:grid-cols-2 min-[521px]:gap-3">
                  <SelectField label="Time" placeholder="Select a time" options={timeSlots} required value={values.time} onChange={set("time")} error={errors.time} />
                  <SelectField label="How should we meet?" options={meetingModes} value={values.mode} onChange={set("mode")} />
                </div>
              </>
            )}
          </div>
        </div>

        <div className="shrink-0 px-6 pb-6">
          <p role="alert" className="text-body-sm text-[#d0442b] not-empty:pb-3">
            {status === "idle" || status === "sending" ? null : problems[status]}
          </p>
          <div className="flex items-center justify-between gap-2.5">
            {step > 0 && !done && (
              <button type="button" disabled={sending} onClick={() => goTo(step - 1)} className={buttonClass("secondary", "min-h-11 py-0 tracking-normal")}>
                Back
              </button>
            )}
            <button type="submit" aria-disabled={sending} className={buttonClass("primary", "ml-auto min-h-11 py-0 tracking-normal aria-disabled:opacity-70")}>
              {done ? "Done" : sending ? "Sending…" : step === 2 ? "Book my demo" : "Continue"}
              {!done && !sending && (
                <span aria-hidden className="transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-[3px]">
                  →
                </span>
              )}
            </button>
          </div>
        </div>
      </form>
    </dialog>
  );
}
