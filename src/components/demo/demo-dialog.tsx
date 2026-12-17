"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Calendar } from "@/components/demo/calendar";
import { DEMO_EVENT } from "@/components/demo/open-demo";
import {
  businessTypes,
  countries,
  emptyValues,
  fetchOpenTimes,
  firstBookable,
  isBookable,
  labelOf,
  longDate,
  meetingModes,
  needsPhone,
  newRequestId,
  readPhone,
  shortDate,
  stepOf,
  submitDemoRequest,
  timeSlots,
  todayInLagos,
  toPayload,
  validate,
  type DemoErrors,
  type DemoField,
  type DemoValues,
  type MeetingMode,
} from "@/lib/demo-request";

const DONE = 2;
/** The popup narrows as it goes: calendar, details, thank you. */
const widths = ["max-w-[780px]", "max-w-[620px]", "max-w-[500px]"];

const problems = {
  failed: "We couldn’t send your request. Check your connection and try again.",
  rate_limited: "You’ve tried a few times in a row. Wait a few minutes, then try again.",
};

const heading = "text-[24px] leading-[1.2] font-medium tracking-[-0.025em] outline-none pr-9";
const lead = "text-[16px] leading-normal text-pretty text-ink-2";
const label = "text-[15px] font-medium";
const errorText = "text-[14px] leading-[1.4] text-error";
const control =
  "box-border min-h-12 w-full rounded-[14px] border bg-white px-3.5 text-[16px] text-ink placeholder:text-[#6f7687] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const line = (bad?: string) => (bad ? "border-error-line" : "border-field");

type ControlProps = { id: string; "aria-invalid"?: true; "aria-describedby"?: string };

function Field({ text, error, wide, children }: { text: string; error?: string; wide?: boolean; children: (p: ControlProps) => ReactNode }) {
  const id = useId();
  return (
    <div className={`flex min-w-0 flex-col gap-[7px] ${wide ? "col-span-full" : ""}`}>
      <label htmlFor={id} className={label}>
        {text}
      </label>
      {children({ id, ...(error && { "aria-invalid": true, "aria-describedby": `${id}-error` }) })}
      {error && (
        <span id={`${id}-error`} className={errorText}>
          {error}
        </span>
      )}
    </div>
  );
}

function Chevron() {
  return (
    <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#565b68" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute top-[17px] right-4">
      <path d="M3 5l4 4 4-4" />
    </svg>
  );
}

/** Booking popup. Mounted once in the layout and opened with `openDemo()`. */
export function DemoDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const requestId = useRef("");
  const titleId = useId();
  const timeId = useId();
  const calendarId = useId();

  const [today, setToday] = useState("");
  const [opens, setOpens] = useState(0);
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<DemoValues>(emptyValues);
  const [errors, setErrors] = useState<DemoErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | keyof typeof problems>("idle");
  /** Bumped to check the open times again, after a time turns out to be taken. */
  const [recheck, setRecheck] = useState(0);
  /** The open times for one day, from the backend. `times` is null when they couldn't be loaded. */
  const [openTimes, setOpenTimes] = useState<{ key: string; times: string[] | null } | null>(null);

  const done = step === DONE;
  const sending = status === "sending";
  const phone = readPhone(values.code, values.phone);

  const focusHeading = () => {
    if (body.current) body.current.scrollTop = 0;
    dialog.current?.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
  };

  useEffect(() => {
    const onOpen = () => {
      const el = dialog.current;
      if (!el || el.open) return;
      const now = todayInLagos();
      flushSync(() => {
        setToday(now);
        setOpens((n) => n + 1);
        // Closing part-way keeps what was typed. A finished booking starts fresh.
        const base = done ? emptyValues : values;
        if (done) {
          requestId.current = "";
          setStep(0);
        }
        setStatus("idle");
        setErrors({});
        setValues({ ...base, date: base.date && isBookable(base.date, now) ? base.date : firstBookable(now) });
      });
      el.showModal();
      focusHeading();
    };
    window.addEventListener(DEMO_EVENT, onOpen);
    return () => window.removeEventListener(DEMO_EVENT, onOpen);
  }, [done, values]);

  const timesKey = `${values.date}#${opens}#${recheck}`;
  const checking = step === 0 && openTimes?.key !== timesKey;
  const isOpen = (t: string) => !openTimes?.times || openTimes.times.includes(t);
  const noTimes = !checking && openTimes?.times?.length === 0;

  // Which times are still free on the chosen day. A time booked meanwhile is caught by the booking's 409.
  useEffect(() => {
    if (step !== 0 || !values.date) return;
    const date = values.date;
    const stop = new AbortController();
    fetchOpenTimes(date, stop.signal).then((times) => {
      if (stop.signal.aborted) return;
      setOpenTimes({ key: timesKey, times });
      setValues((v) => {
        if (!times || v.date !== date || !v.time || times.includes(v.time)) return v;
        requestId.current = "";
        return { ...v, time: "" };
      });
    });
    return () => stop.abort();
  }, [step, values.date, timesKey]);

  const goTo = (next: number, found: DemoErrors = {}) => {
    flushSync(() => {
      setStep(next);
      setErrors(found);
    });
    focusHeading();
  };

  const set = (key: DemoField) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
    requestId.current = ""; // changed details are a new request; an unchanged retry keeps its id
    if (!sending) setStatus("idle");
  };

  /** Focuses the first field with a problem, or the first time slot. */
  const focusProblem = (found: DemoErrors) => {
    const target = found.time || found.date ? "[data-slot]:not(:disabled)" : "[aria-invalid]";
    body.current?.querySelector<HTMLElement>(target)?.focus();
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (done) return dialog.current?.close();

    const found = validate(step, values);
    if (Object.keys(found).length) {
      flushSync(() => setErrors(found));
      return focusProblem(found);
    }
    if (step === 0) return goTo(1);

    requestId.current ||= newRequestId();
    setStatus("sending");
    const result = await submitDemoRequest(toPayload(values, requestId.current));
    setStatus("idle");
    if (result.status === "ok") return goTo(DONE);
    if (result.status === "slot_taken") {
      setValues((v) => ({ ...v, time: "" }));
      setRecheck((n) => n + 1);
      return goTo(0, { time: "That time has just been taken. Pick another." });
    }
    if (result.status === "invalid") {
      // Also covers a popup left open past midnight, when the chosen day is no longer bookable.
      setToday(todayInLagos());
      const first = Object.keys(result.errors)[0] as DemoField;
      goTo(stepOf(first), result.errors);
      return focusProblem(result.errors);
    }
    setStatus(result.status);
  };

  /** Click outside to close, for browsers without `closedby` (Safari). */
  const onDialogClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target !== e.currentTarget || "closedBy" in HTMLDialogElement.prototype) return;
    const r = e.currentTarget.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.currentTarget.close();
  };

  const time = labelOf(timeSlots, values.time);
  const firstName = values.name.trim().split(/\s+/)[0] || "friend";
  const how: Record<MeetingMode, string> = {
    phone_call: `We’ll call ${phone.pretty}`,
    whatsapp: `We’ll message ${phone.pretty} on WhatsApp`,
    video_call: `We’ll send a video link to ${values.email.trim()}`,
    email: `We’ll write to ${values.email.trim()}`,
  };
  const doneText = `${how[values.mode]}${values.mode === "video_call" ? " for " : " on "}${values.date && longDate(values.date)} at ${time}. If service gets busy, we’re happy to move it.`;
  const timeHint =
    errors.time ??
    errors.date ??
    (checking ? "Checking which times are free…" : noTimes ? "Every time on this day is booked. Pick another day." : undefined);
  const timeHintIsProblem = Boolean(errors.time ?? errors.date ?? noTimes);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onClick={onDialogClick}
      {...{ closedby: "any" }}
      className={`book-dialog m-auto outline-none box-border max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] flex-col overflow-hidden rounded-[28px] border border-[#dde1ec] bg-white p-0 text-ink shadow-[0_24px_70px_rgba(20,28,60,0.16)] open:flex max-[480px]:mb-2.5 max-[480px]:max-h-[calc(100dvh-20px)] max-[480px]:w-[calc(100%-20px)] ${widths[step]}`}
    >
      <button
        type="button"
        aria-label="Close"
        onClick={() => dialog.current?.close()}
        className="absolute top-[18px] right-3 z-10 flex size-11 cursor-pointer items-center justify-center rounded-full bg-white text-ink"
      >
        <svg aria-hidden width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M3 3l12 12M15 3L3 15" />
        </svg>
      </button>

      <form noValidate onSubmit={onSubmit} aria-labelledby={titleId} className="flex min-h-0 flex-1 flex-col">
        <div ref={body} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          {step === 0 && today && (
            <div className="grid grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] max-[760px]:flex max-[760px]:flex-col">
              <div className="box-border bg-[#e9edf8] px-6 pt-5 pb-[22px] max-[760px]:order-3 max-[760px]:px-4 max-[760px]:pt-3 max-[760px]:pb-3.5 max-[480px]:px-2 max-[480px]:pt-2.5 max-[480px]:pb-3">
                <span id={calendarId} className="sr-only">
                  Day
                </span>
                <Calendar key={`${today}-${opens}`} today={today} value={values.date} onChange={set("date")} labelledBy={calendarId} />
              </div>
              <div className="box-border flex flex-col gap-2.5 p-7 max-[760px]:contents">
                <h2 id={titleId} tabIndex={-1} className={`${heading} max-[760px]:order-1 max-[760px]:mx-6 max-[760px]:mt-7 max-[760px]:pr-11 max-[480px]:mx-5 max-[480px]:mt-6`}>
                  Let’s find a good day to talk
                </h2>
                <p className={`${lead} max-[760px]:order-2 max-[760px]:mx-6 max-[760px]:mt-2 max-[760px]:mb-[18px] max-[480px]:mx-5 max-[480px]:mb-4`}>
                  We’ll show you Servd and answer your questions. There’s no pressure to sign up.
                </p>
                <div className="mt-auto flex flex-col gap-2.5 pt-3.5 max-[760px]:order-4 max-[760px]:m-0 max-[760px]:px-6 max-[760px]:pt-[18px] max-[760px]:pb-3 max-[480px]:px-5 max-[480px]:pt-4 max-[480px]:pb-2.5">
                  <span id={timeId} className={label}>
                    Times on {values.date && longDate(values.date)}
                  </span>
                  <div role="group" aria-labelledby={timeId} aria-describedby={`${timeId}-hint`} className="grid grid-cols-2 gap-2 max-[760px]:grid-cols-4">
                    {timeSlots.map((t) => {
                      const on = values.time === t.value;
                      const taken = !checking && !isOpen(t.value);
                      return (
                        <button
                          key={t.value}
                          type="button"
                          data-slot
                          aria-pressed={on}
                          disabled={checking || taken}
                          onClick={() => set("time")(t.value)}
                          className={`min-h-11 cursor-pointer rounded-xl border text-[15px] font-medium tabular-nums transition-opacity disabled:cursor-default ${on ? "border-brand bg-[#e9edf8]" : "border-field bg-white"} ${checking ? "opacity-50" : ""} ${taken ? "border-transparent bg-[#f1f3f7] text-ink-3 line-through" : ""}`}
                        >
                          {t.label}
                          {taken && <span className="sr-only">, booked</span>}
                        </button>
                      );
                    })}
                  </div>
                  <span id={`${timeId}-hint`} role="status" className={`min-h-5 text-[14px] leading-[1.4] ${timeHintIsProblem ? "text-error" : "text-ink-2"}`}>
                    {timeHint ?? "Lagos time"}
                  </span>
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="fade-in flex flex-col gap-5 p-7 max-[480px]:px-5 max-[480px]:py-6">
              <div className="flex flex-col gap-2">
                <h2 id={titleId} tabIndex={-1} className={heading}>
                  Tell us a little about your place
                </h2>
                <p className={lead}>So we can come prepared and keep it useful for you.</p>
              </div>
              <div className="grid grid-cols-2 items-start gap-x-4 gap-y-[18px] max-[480px]:grid-cols-1">
                <Field text="Full name" error={errors.name}>
                  {(p) => <input {...p} type="text" autoComplete="name" maxLength={100} placeholder="Ada Okafor" value={values.name} onChange={(e) => set("name")(e.target.value)} className={`${control} ${line(errors.name)}`} />}
                </Field>
                <Field text="Email" error={errors.email}>
                  {(p) => (
                    <input
                      {...p}
                      type="email"
                      autoComplete="email"
                      autoCapitalize="none"
                      spellCheck={false}
                      maxLength={254}
                      placeholder="ada@yourplace.com"
                      value={values.email}
                      onChange={(e) => set("email")(e.target.value)}
                      className={`${control} ${line(errors.email)}`}
                    />
                  )}
                </Field>
                <Field text="Type of business" error={errors.type}>
                  {(p) => (
                    <div className="relative">
                      <select {...p} value={values.type} onChange={(e) => set("type")(e.target.value)} className={`${control} ${line(errors.type)} cursor-pointer appearance-none pr-10`}>
                        <option value="">Choose one</option>
                        {businessTypes.map((b) => (
                          <option key={b.value} value={b.value}>
                            {b.label}
                          </option>
                        ))}
                      </select>
                      <Chevron />
                    </div>
                  )}
                </Field>
                <Field text="Number of tables" error={errors.tables}>
                  {(p) => (
                    <input {...p} type="text" inputMode="numeric" maxLength={4} placeholder="18" value={values.tables} onChange={(e) => set("tables")(e.target.value)} className={`${control} ${line(errors.tables)}`} />
                  )}
                </Field>
                <Field text="Locations" error={errors.locations} wide>
                  {(p) => (
                    <input {...p} type="text" maxLength={200} placeholder="Lekki, Ikeja" value={values.locations} onChange={(e) => set("locations")(e.target.value)} className={`${control} ${line(errors.locations)}`} />
                  )}
                </Field>
                <Field text="How should we reach you?" error={errors.mode} wide={!needsPhone(values.mode)}>
                  {(p) => (
                    <div className="relative">
                      <select {...p} value={values.mode} onChange={(e) => set("mode")(e.target.value)} className={`${control} ${line(errors.mode)} cursor-pointer appearance-none pr-10`}>
                        {meetingModes.map((m) => (
                          <option key={m.value} value={m.value}>
                            {m.label}
                          </option>
                        ))}
                      </select>
                      <Chevron />
                    </div>
                  )}
                </Field>
                {needsPhone(values.mode) && (
                  <Field text={values.mode === "whatsapp" ? "WhatsApp number" : "Phone number"} error={errors.phone}>
                    {(p) => (
                      <div
                        className={`flex rounded-[14px] border bg-white focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent ${line(errors.phone)}`}
                      >
                        <div className="relative flex flex-none items-center gap-[7px] border-r border-line pr-[11px] pl-3.5 text-[16px] tabular-nums">
                          <span aria-hidden>+{values.code}</span>
                          <svg aria-hidden width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="#565b68" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 5l4 4 4-4" />
                          </svg>
                          <select
                            aria-label="Country code"
                            value={values.code}
                            onChange={(e) => set("code")(e.target.value)}
                            className="absolute inset-0 size-full cursor-pointer text-[16px] opacity-0"
                          >
                            {countries.map((c) => (
                              <option key={c.code} value={c.code}>
                                {c.label} +{c.code}
                              </option>
                            ))}
                          </select>
                        </div>
                        <input
                          {...p}
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel-national"
                          maxLength={30}
                          placeholder={values.code === "234" ? "803 000 0000" : "Your number"}
                          value={values.phone}
                          onChange={(e) => set("phone")(e.target.value)}
                          className="box-border min-h-[46px] min-w-0 flex-1 rounded-r-[13px] bg-transparent px-3 text-[16px] text-ink outline-none placeholder:text-[#6f7687]"
                        />
                      </div>
                    )}
                  </Field>
                )}
              </div>
            </div>
          )}

          {done && (
            <div className="fade-in flex flex-col gap-2.5 px-7 pt-8 pb-[30px] max-[480px]:px-5 max-[480px]:py-6">
              <h2 id={titleId} tabIndex={-1} className={heading}>
                Thank you, {firstName}. We’ll talk soon
              </h2>
              <p className={`${lead} [overflow-wrap:anywhere]`}>{doneText}</p>
              <dl className="mt-3.5 border-t border-[#e6e9f2]">
                {[
                  ["Business", labelOf(businessTypes, values.type)],
                  ["Tables", values.tables.trim()],
                  ["Locations", values.locations.trim()],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 border-b border-[#e6e9f2] py-3 text-[16px]">
                    <dt className="flex-none text-ink-2">{k}</dt>
                    <dd className="min-w-0 text-right [overflow-wrap:anywhere]">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>

        <div className="flex flex-none flex-wrap items-center justify-between gap-3 border-t border-[#e6e9f2] bg-[#fafbfd] py-4 pr-4 pl-7 max-[480px]:gap-2 max-[480px]:py-3 max-[480px]:pr-3 max-[480px]:pl-5">
          <p role="alert" className="w-full text-[14px] leading-[1.4] text-error empty:hidden">
            {status === "failed" || status === "rate_limited" ? problems[status] : null}
          </p>
          <span className="text-[16px] leading-[1.3] font-medium whitespace-nowrap">
            {values.date && shortDate(values.date)}
            {values.time && `, ${time}`}
          </span>
          <div className="ml-auto flex gap-2">
            {step === 1 && (
              <button
                type="button"
                disabled={sending}
                onClick={() => goTo(0)}
                className="min-h-[46px] cursor-pointer rounded-[14px] border border-field bg-white px-4 text-[16px] font-medium text-ink"
              >
                Back
              </button>
            )}
            <button
              type="submit"
              aria-disabled={sending}
              className="min-h-[46px] cursor-pointer rounded-[14px] bg-brand px-5 text-[16px] font-medium text-white transition-colors hover:bg-brand-hover aria-disabled:opacity-70"
            >
              {done ? "Done" : sending ? "Sending…" : step === 1 ? "Book my demo" : "Continue"}
            </button>
          </div>
        </div>
      </form>
    </dialog>
  );
}

