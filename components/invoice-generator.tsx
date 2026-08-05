"use client";

import { FormEvent, useRef, useState } from "react";

import { Brand } from "@/components/brand";
import {
  ArrowIcon,
  CheckIcon,
  DownloadIcon,
  ExternalIcon,
  LinkIcon,
} from "@/components/icons";
import { extractListingId, listingUrl } from "@/lib/listing-url";
import type { GarageListing } from "@/lib/types";

const SAMPLE_ID = "f0aafdcc-73b1-4cd0-bc14-36f1a722df30";
const SAMPLE_URL = `https://www.shopgarage.com/listing/2025-MidWest-Freightliner-4x4-Pumper-${SAMPLE_ID}`;

type RequestState = "idle" | "loading" | "success" | "error";

function formatCurrency(value: number | null) {
  if (value === null) return "Contact for price";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function sentenceCase(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
}

function InvoiceMockup({ listing }: { listing: GarageListing | null }) {
  const title = listing?.listingTitle ?? "Your truck listing";
  const price = listing ? formatCurrency(listing.sellingPrice) : "$—";
  const image = listing?.listingImages[0]?.url;

  return (
    <div className="mockup-wrap" aria-hidden="true">
      <div className="paper-shadow paper-shadow-one" />
      <div className="paper-shadow paper-shadow-two" />
      <div className="invoice-paper">
        <div className="paper-header">
          <Brand compact />
          <span>PRO FORMA</span>
        </div>
        <div className="paper-rule" />
        <div className="paper-meta">
          <span>INVOICE</span>
          <span>FOR BOARD REVIEW</span>
        </div>
        {image ? (
          // The source comes from Garage's own listing API.
          // eslint-disable-next-line @next/next/no-img-element
          <img className="paper-photo" src={image} alt="" />
        ) : (
          <div className="paper-photo-placeholder">
            <TruckDrawing />
          </div>
        )}
        <p className="paper-kicker">LISTED EQUIPMENT</p>
        <h2>{title}</h2>
        <div className="paper-lines">
          <span />
          <span />
        </div>
        <div className="paper-total">
          <span>Listed price</span>
          <strong>{price}</strong>
        </div>
        <div className="paper-footer">
          <span>SHOPGARAGE.COM</span>
          <span>01</span>
        </div>
      </div>
      <div className="ready-stamp">
        <CheckIcon />
        PDF READY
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
      <circle cx="348" cy="98" r="6" fill="#e44b34" />
      <circle cx="207" cy="63" r="6" fill="#e44b34" />
    </svg>
  );
}

function LoadingCard() {
  return (
    <section className="result-shell loading-shell" aria-label="Loading listing" aria-live="polite">
      <div className="skeleton skeleton-image" />
      <div className="skeleton-copy">
        <div className="skeleton skeleton-label" />
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-title short" />
        <div className="skeleton skeleton-price" />
        <div className="skeleton skeleton-text" />
        <div className="skeleton skeleton-text short" />
      </div>
      <span className="sr-only">Fetching live listing details from Garage…</span>
    </section>
  );
}

export function InvoiceGenerator() {
  const [input, setInput] = useState("");
  const [state, setState] = useState<RequestState>("idle");
  const [listing, setListing] = useState<GarageListing | null>(null);
  const [error, setError] = useState("");
  const requestCounter = useRef(0);

  async function loadListing(value: string) {
    const id = extractListingId(value);

    if (!id) {
      setListing(null);
      setError("Paste a Garage listing URL containing a valid listing ID.");
      setState("error");
      return;
    }

    const requestId = ++requestCounter.current;
    setError("");
    setListing(null);
    setState("loading");

    try {
      const response = await fetch(`/api/listings/${id}`);
      const payload = (await response.json()) as GarageListing | { error?: string };

      if (!response.ok) {
        throw new Error("error" in payload && payload.error ? payload.error : "Unable to load listing.");
      }

      if (requestId !== requestCounter.current) return;
      setListing(payload as GarageListing);
      setState("success");

      window.setTimeout(() => {
        document.getElementById("invoice-result")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 80);
    } catch (caughtError) {
      if (requestId !== requestCounter.current) return;
      setError(caughtError instanceof Error ? caughtError.message : "Unable to load listing.");
      setState("error");
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void loadListing(input);
  }

  function useSample() {
    setInput(SAMPLE_URL);
    void loadListing(SAMPLE_URL);
  }

  const canonicalUrl = listing ? listingUrl(listing) : "";

  return (
    <main>
      <header className="site-header">
        <a className="header-brand" href="#top">
          <Brand />
        </a>
      </header>

      <div id="top" className="page-grid">
        <section className="hero-copy">
          <div className="eyebrow"><span>Procurement, simplified</span></div>
          <h1>
            From listing to <em>boardroom.</em>
          </h1>
          <p className="hero-lede">
            Create a clean, approval-ready invoice from any Garage fire truck listing—in seconds.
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
                onChange={(event) => setInput(event.target.value)}
                aria-describedby={state === "error" ? "form-error" : "form-help"}
                aria-invalid={state === "error"}
              />
              <button className="submit-button" type="submit" disabled={state === "loading"}>
                <span>{state === "loading" ? "Fetching" : "Create invoice"}</span>
                {state === "loading" ? <span className="button-spinner" /> : <ArrowIcon />}
              </button>
            </div>
            <div className="form-caption">
              <p id={state === "error" ? "form-error" : "form-help"} role={state === "error" ? "alert" : undefined}>
                {state === "error" ? error : "We only use the URL to retrieve public listing details."}
              </p>
              <button type="button" className="sample-button" onClick={useSample}>
                Try an example
                <ArrowIcon />
              </button>
            </div>
          </form>

        </section>

        <section className="hero-visual" aria-label="Invoice preview">
          <div className="visual-caption">
            <span>PREVIEW / 01</span>
            <span className="caption-line" />
            <span>LETTER · PDF</span>
          </div>
          <InvoiceMockup listing={listing} />
        </section>
      </div>

      {state === "loading" && <LoadingCard />}

      {state === "success" && listing && (
        <section id="invoice-result" className="result-section" aria-live="polite">
          <div className="result-heading">
            <div>
              <span className="success-chip"><CheckIcon /> Invoice ready</span>
              <h2>Review before you download.</h2>
            </div>
          </div>

          <article className="result-card">
            <div className="listing-image-wrap">
              {listing.listingImages[0] ? (
                // The source comes from Garage's own listing API.
                // eslint-disable-next-line @next/next/no-img-element
                <img src={listing.listingImages[0].url} alt={listing.listingTitle} />
              ) : (
                <div className="image-fallback"><TruckDrawing /></div>
              )}
              <span className="listing-status">
                <span />
                {sentenceCase(listing.status)} listing
              </span>
            </div>

            <div className="listing-content">
              <div className="listing-overline">
                <span>{listing.category?.name ?? "Specialty equipment"}</span>
                {listing.address?.state && <span>{listing.address.state}</span>}
              </div>
              <h3>{listing.listingTitle}</h3>
              <p className="listing-price">{formatCurrency(listing.sellingPrice)}</p>

              <dl className="detail-grid">
                <div><dt>Year</dt><dd>{listing.itemAge ?? "—"}</dd></div>
                <div><dt>Make</dt><dd>{listing.itemBrand ?? "—"}</dd></div>
                <div><dt>Listing #</dt><dd>{listing.secondaryId ?? listing.id.slice(0, 8).toUpperCase()}</dd></div>
              </dl>

              <p className="listing-description">
                {listing.listingDescription.split(/\n\s*\n/)[0]}
              </p>

              <div className="result-actions">
                <a className="download-button" href={`/api/invoices/${listing.id}`}>
                  <DownloadIcon />
                  Download invoice
                  <span>PDF</span>
                </a>
                <a className="source-link" href={canonicalUrl} target="_blank" rel="noreferrer">
                  View original listing <ExternalIcon />
                </a>
              </div>
            </div>
          </article>

        </section>
      )}

      <footer>
        <Brand compact />
        <span>Invoice Desk · 2026</span>
      </footer>
    </main>
  );
}
