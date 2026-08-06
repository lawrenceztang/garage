"use client";

import { FormEvent, useRef, useState } from "react";

import { Brand } from "@/components/brand";
import {
  ArrowIcon,
  DownloadIcon,
  LinkIcon,
} from "@/components/icons";
import {
  extractListingId,
  INVALID_LISTING_URL_MESSAGE,
} from "@/lib/listing-url";

const SAMPLE_ID = "f0aafdcc-73b1-4cd0-bc14-36f1a722df30";
const SAMPLE_URL = `https://www.shopgarage.com/listing/2025-MidWest-Freightliner-4x4-Pumper-${SAMPLE_ID}`;

type RequestState = "idle" | "loading" | "success" | "error";

function InvoiceMockup() {
  return (
    <div className="mockup-wrap" aria-hidden="true">
      <div className="paper-shadow paper-shadow-one" />
      <div className="paper-shadow paper-shadow-two" />
      <div className="invoice-paper">
        <div className="paper-header">
          <Brand compact />
        </div>
        <div className="paper-rule" />
        <div className="paper-meta">
          <span>INVOICE</span>
        </div>
        <div className="paper-photo-placeholder">
          <TruckDrawing />
        </div>
        <p className="paper-kicker">LISTED EQUIPMENT</p>
        <h2>Your truck listing</h2>
        <div className="paper-lines">
          <span />
          <span />
        </div>
        <div className="paper-total">
          <span>Listed price</span>
          <strong>$—</strong>
        </div>
      </div>
    </div>
  );
}

function TruckDrawing() {
  return (
    <svg viewBox="0 0 420 190" role="presentation">
      <path d="M53 127h286l24 17H42z" fill="currentColor" opacity=".08" />
      <path d="M65 65h194v77H65z" fill="none" stroke="currentColor" strokeWidth="4" />
      <path d="M259 84h61l34 33v25h-95z" fill="none" stroke="currentColor" strokeWidth="4" />
      <path d="M275 92h37l24 24h-61z" fill="currentColor" opacity=".14" />
      <path d="M80 79h85v42H80zM180 79h63v42h-63z" fill="currentColor" opacity=".1" />
      <path d="M95 64V46h83v18M111 46V35h51v11" fill="none" stroke="currentColor" strokeWidth="4" />
      <path d="M79 92h166M79 109h166M287 73h27" stroke="currentColor" strokeWidth="3" />
      <circle cx="111" cy="144" r="21" fill="#f4f0e7" stroke="currentColor" strokeWidth="5" />
      <circle cx="111" cy="144" r="7" fill="currentColor" />
      <circle cx="300" cy="144" r="21" fill="#f4f0e7" stroke="currentColor" strokeWidth="5" />
      <circle cx="300" cy="144" r="7" fill="currentColor" />
      <path d="M64 124H47v-17h17M355 126h14" fill="none" stroke="currentColor" strokeWidth="4" />
      <circle cx="348" cy="98" r="6" fill="#f97315" />
      <circle cx="207" cy="63" r="6" fill="#f97315" />
    </svg>
  );
}

function downloadFilename(response: Response, id: string) {
  const disposition = response.headers.get("content-disposition");
  return disposition?.match(/filename="([^"]+)"/i)?.[1] ?? `garage-listing-${id}-invoice.pdf`;
}

export function InvoiceGenerator() {
  const [input, setInput] = useState("");
  const [state, setState] = useState<RequestState>("idle");
  const [error, setError] = useState("");
  const requestCounter = useRef(0);

  async function downloadInvoice(value: string) {
    const id = extractListingId(value);

    if (!id) {
      setError(INVALID_LISTING_URL_MESSAGE);
      setState("error");
      return;
    }

    const requestId = ++requestCounter.current;
    setError("");
    setState("loading");

    try {
      const response = await fetch(`/api/invoices/${id}`);

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error ?? "The invoice could not be generated. Please try again.");
      }

      if (requestId !== requestCounter.current) return;
      const file = await response.blob();
      if (requestId !== requestCounter.current) return;
      const objectUrl = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = downloadFilename(response, id);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1_000);

      setState("success");
    } catch (caughtError) {
      if (requestId !== requestCounter.current) return;
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "The invoice could not be generated. Please try again.",
      );
      setState("error");
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void downloadInvoice(input);
  }

  function useSample() {
    setInput(SAMPLE_URL);
    void downloadInvoice(SAMPLE_URL);
  }

  return (
    <main>
      <header className="site-header">
        <a className="header-brand" href="#top">
          <Brand />
        </a>
      </header>

      <div id="top" className="page-grid">
        <section className="hero-copy">
          <h1>Create a PDF invoice.</h1>
          <p className="hero-lede">
            Paste any Garage fire truck listing to download a clean, board-ready invoice.
          </p>

          <form className="url-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="listing-url">Garage listing URL</label>
            <div className={`input-row ${state === "error" ? "has-error" : ""}`}>
              <span className="input-icon"><LinkIcon /></span>
              <input
                id="listing-url"
                name="listing-url"
                type="url"
                inputMode="url"
                autoComplete="url"
                placeholder="https://www.shopgarage.com/listing/..."
                value={input}
                onChange={(event) => {
                  setInput(event.target.value);
                  if (state !== "loading") {
                    setError("");
                    setState("idle");
                  }
                }}
                aria-describedby={
                  state === "error" ? "form-error" : state === "success" ? "form-status" : undefined
                }
                aria-invalid={state === "error"}
              />
              <button className="submit-button" type="submit" disabled={state === "loading"}>
                <span>{state === "loading" ? "Preparing PDF" : "Download invoice"}</span>
                {state === "loading" ? <span className="button-spinner" /> : <DownloadIcon />}
              </button>
            </div>
            <div className="form-caption">
              {state === "error" && <p id="form-error" role="alert">{error}</p>}
              {state === "success" && <p id="form-status" role="status">Invoice downloaded.</p>}
              <button
                type="button"
                className="sample-button"
                onClick={useSample}
                disabled={state === "loading"}
              >
                Download example
                <ArrowIcon />
              </button>
            </div>
          </form>

        </section>

        <section className="hero-visual" aria-label="Invoice preview">
          <InvoiceMockup />
        </section>
      </div>
    </main>
  );
}
