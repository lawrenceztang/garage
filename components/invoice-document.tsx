import {
  Document,
  Image,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";

import { listingUrl } from "@/lib/listing-url";
import type { GarageListing } from "@/lib/types";

const colors = {
  ink: "#171916",
  muted: "#666B62",
  subtle: "#8B8E87",
  line: "#D8D8D1",
  paper: "#FFFEFA",
  wash: "#F0EFE9",
  signal: "#E84D35",
  green: "#3A7B4D",
};

const styles = StyleSheet.create({
  page: {
    paddingTop: 42,
    paddingRight: 46,
    paddingBottom: 54,
    paddingLeft: 46,
    color: colors.ink,
    backgroundColor: colors.paper,
    fontFamily: "Helvetica",
    fontSize: 9,
    lineHeight: 1.45,
  },
  header: {
    marginBottom: 18,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
  brandMark: {
    width: 22,
    height: 22,
    marginRight: 8,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#FFFFFF",
    backgroundColor: colors.ink,
    borderRadius: 3,
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
  },
  brandName: {
    fontSize: 17,
    fontFamily: "Helvetica-Bold",
    letterSpacing: -0.8,
  },
  proForma: {
    color: colors.muted,
    fontSize: 7.5,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 1.5,
  },
  signalRule: {
    height: 3,
    marginBottom: 17,
    backgroundColor: colors.signal,
  },
  documentMeta: {
    marginBottom: 18,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  invoiceLabel: {
    marginBottom: 5,
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 1.5,
  },
  invoiceNumber: {
    fontSize: 19,
    fontFamily: "Helvetica-Bold",
    letterSpacing: -0.5,
  },
  metaGrid: {
    width: 225,
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  metaItem: {
    width: 75,
    marginLeft: 12,
  },
  metaLabel: {
    marginBottom: 3,
    color: colors.subtle,
    fontSize: 6.5,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  metaValue: {
    fontSize: 8.2,
    fontFamily: "Helvetica-Bold",
  },
  heroImage: {
    width: "100%",
    height: 174,
    objectFit: "cover",
    objectPosition: "center",
    borderRadius: 4,
  },
  heroFallback: {
    width: "100%",
    height: 130,
    padding: 24,
    display: "flex",
    justifyContent: "center",
    backgroundColor: colors.wash,
    borderRadius: 4,
  },
  fallbackLabel: {
    marginBottom: 7,
    color: colors.signal,
    fontSize: 7,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 1.2,
  },
  fallbackTitle: {
    width: "78%",
    fontSize: 20,
    fontFamily: "Helvetica-Bold",
    lineHeight: 1.05,
  },
  titleBlock: {
    marginTop: 17,
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  titleWrap: {
    width: "69%",
  },
  overline: {
    marginBottom: 6,
    color: colors.signal,
    fontSize: 7,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 1.15,
    textTransform: "uppercase",
  },
  listingTitle: {
    fontSize: 20,
    fontFamily: "Helvetica-Bold",
    lineHeight: 1.08,
    letterSpacing: -0.55,
  },
  priceWrap: {
    width: "29%",
    alignItems: "flex-end",
  },
  priceLabel: {
    marginBottom: 5,
    color: colors.subtle,
    fontSize: 6.5,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 0.9,
    textTransform: "uppercase",
  },
  price: {
    fontSize: 18,
    fontFamily: "Helvetica-Bold",
    letterSpacing: -0.6,
  },
  facts: {
    marginTop: 16,
    marginBottom: 16,
    display: "flex",
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: colors.line,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  fact: {
    width: "25%",
    paddingTop: 9,
    paddingRight: 10,
    paddingBottom: 9,
    paddingLeft: 10,
    borderRightWidth: 1,
    borderRightColor: colors.line,
  },
  factFirst: {
    paddingLeft: 0,
  },
  factLast: {
    borderRightWidth: 0,
  },
  factLabel: {
    marginBottom: 3,
    color: colors.subtle,
    fontSize: 6.2,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 0.9,
    textTransform: "uppercase",
  },
  factValue: {
    fontSize: 8.5,
    fontFamily: "Helvetica-Bold",
  },
  table: {
    marginTop: 2,
  },
  tableHeader: {
    paddingTop: 7,
    paddingBottom: 7,
    display: "flex",
    flexDirection: "row",
    color: colors.muted,
    backgroundColor: colors.wash,
    fontSize: 6.5,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  tableRow: {
    minHeight: 49,
    paddingTop: 10,
    paddingBottom: 10,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  colDescription: {
    width: "60%",
    paddingLeft: 10,
    paddingRight: 12,
  },
  colQty: {
    width: "12%",
    textAlign: "center",
  },
  colAmount: {
    width: "28%",
    paddingRight: 10,
    textAlign: "right",
  },
  itemTitle: {
    marginBottom: 3,
    fontFamily: "Helvetica-Bold",
    fontSize: 8.5,
  },
  itemNote: {
    color: colors.muted,
    fontSize: 7,
  },
  totalArea: {
    marginTop: 13,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  approvalNote: {
    width: "54%",
    padding: 11,
    color: colors.muted,
    backgroundColor: colors.wash,
    borderRadius: 3,
    fontSize: 7.1,
    lineHeight: 1.5,
  },
  approvalStrong: {
    marginBottom: 3,
    color: colors.ink,
    fontFamily: "Helvetica-Bold",
  },
  totals: {
    width: "37%",
  },
  totalRow: {
    marginBottom: 6,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    color: colors.muted,
    fontSize: 7.5,
  },
  totalRule: {
    height: 1,
    marginTop: 2,
    marginBottom: 8,
    backgroundColor: colors.ink,
  },
  grandTotal: {
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  grandTotalLabel: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
  },
  grandTotalValue: {
    fontSize: 16,
    fontFamily: "Helvetica-Bold",
    letterSpacing: -0.5,
  },
  descriptionHeader: {
    marginBottom: 21,
  },
  pageEyebrow: {
    marginBottom: 8,
    color: colors.signal,
    fontSize: 7,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  pageTitle: {
    marginBottom: 8,
    fontSize: 23,
    fontFamily: "Helvetica-Bold",
    letterSpacing: -0.7,
  },
  pageIntro: {
    width: "82%",
    color: colors.muted,
    fontSize: 8.5,
  },
  descriptionBlock: {
    marginBottom: 12,
  },
  descriptionHeading: {
    marginTop: 3,
    marginBottom: 7,
    paddingBottom: 5,
    color: colors.ink,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    fontSize: 9.5,
    fontFamily: "Helvetica-Bold",
  },
  descriptionParagraph: {
    color: "#343732",
    fontSize: 8.2,
    lineHeight: 1.55,
  },
  listItem: {
    marginBottom: 4,
    display: "flex",
    flexDirection: "row",
    color: "#343732",
    fontSize: 8,
    lineHeight: 1.42,
  },
  bullet: {
    width: 12,
    color: colors.signal,
    fontFamily: "Helvetica-Bold",
  },
  bulletText: {
    flex: 1,
  },
  sourceBox: {
    marginTop: 10,
    padding: 12,
    backgroundColor: colors.wash,
    borderLeftWidth: 3,
    borderLeftColor: colors.signal,
  },
  sourceLabel: {
    marginBottom: 4,
    color: colors.muted,
    fontSize: 6.5,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  sourceLink: {
    color: colors.ink,
    fontSize: 7.5,
    textDecoration: "none",
  },
  footer: {
    position: "absolute",
    right: 46,
    bottom: 24,
    left: 46,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    color: colors.subtle,
    fontSize: 6.5,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 0.65,
  },
  footerCenter: {
    color: colors.signal,
  },
});

type DescriptionBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

function parseDescription(description: string): DescriptionBlock[] {
  return description
    .trim()
    .split(/\n\s*\n/)
    .map((chunk) => chunk.split(/\n/).map((line) => line.trim()).filter(Boolean))
    .filter((lines) => lines.length > 0)
    .map((lines) => {
      if (lines.length > 1) return { type: "list", items: lines } as const;

      const text = lines[0];
      const looksLikeHeading =
        text.length < 58 &&
        !/[.!?]$/.test(text) &&
        text.split(/\s+/).length <= 7;

      return looksLikeHeading
        ? ({ type: "heading", text } as const)
        : ({ type: "paragraph", text } as const);
    });
}

function formatCurrency(value: number | null) {
  if (value === null) return "Contact Garage";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(value: Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(value);
}

function Footer() {
  return (
    <View style={styles.footer} fixed>
      <Text>GARAGE TECHNOLOGIES, INC.</Text>
      <Text style={styles.footerCenter}>PRO FORMA · FOR REVIEW ONLY</Text>
      <Text render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
    </View>
  );
}

function Header() {
  return (
    <>
      <View style={styles.header}>
        <View style={styles.brand}>
          <View style={styles.brandMark}><Text>G</Text></View>
          <Text style={styles.brandName}>garage</Text>
        </View>
        <Text style={styles.proForma}>PRO FORMA INVOICE</Text>
      </View>
      <View style={styles.signalRule} />
    </>
  );
}

type InvoiceDocumentProps = {
  listing: GarageListing;
  heroImage?: string | null;
  issuedAt: string;
};

export function InvoiceDocument({ listing, heroImage, issuedAt }: InvoiceDocumentProps) {
  const issueDate = new Date(issuedAt);
  const validDate = new Date(issueDate);
  validDate.setUTCDate(validDate.getUTCDate() + 30);

  const invoiceNumber = `GRG-${listing.secondaryId ?? listing.id.slice(0, 8).toUpperCase()}`;
  const price = formatCurrency(listing.sellingPrice);
  const description = parseDescription(listing.listingDescription);
  const source = listingUrl(listing);
  const location = listing.address?.state ? `${listing.address.state}, USA` : "United States";

  return (
    <Document
      title={`${listing.listingTitle} — Pro Forma Invoice`}
      author="Garage Invoice Desk"
      subject={`Board review invoice for Garage listing ${listing.id}`}
      creator="Garage Invoice Desk"
    >
      <Page size="LETTER" style={styles.page}>
        <Header />

        <View style={styles.documentMeta}>
          <View>
            <Text style={styles.invoiceLabel}>INVOICE</Text>
            <Text style={styles.invoiceNumber}>{invoiceNumber}</Text>
          </View>
          <View style={styles.metaGrid}>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Issued</Text>
              <Text style={styles.metaValue}>{formatDate(issueDate)}</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Valid through</Text>
              <Text style={styles.metaValue}>{formatDate(validDate)}</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Prepared for</Text>
              <Text style={styles.metaValue}>Board review</Text>
            </View>
          </View>
        </View>

        {heroImage ? (
          // react-pdf images do not expose the DOM alt attribute.
          // eslint-disable-next-line jsx-a11y/alt-text
          <Image style={styles.heroImage} src={heroImage} />
        ) : (
          <View style={styles.heroFallback}>
            <Text style={styles.fallbackLabel}>LISTED EQUIPMENT</Text>
            <Text style={styles.fallbackTitle}>{listing.listingTitle}</Text>
          </View>
        )}

        <View style={styles.titleBlock}>
          <View style={styles.titleWrap}>
            <Text style={styles.overline}>{listing.category?.name ?? "Specialty equipment"}</Text>
            <Text style={styles.listingTitle}>{listing.listingTitle}</Text>
          </View>
          <View style={styles.priceWrap}>
            <Text style={styles.priceLabel}>Listed price</Text>
            <Text style={styles.price}>{price}</Text>
          </View>
        </View>

        <View style={styles.facts}>
          <View style={[styles.fact, styles.factFirst]}>
            <Text style={styles.factLabel}>Year</Text>
            <Text style={styles.factValue}>{listing.itemAge ?? "Not listed"}</Text>
          </View>
          <View style={styles.fact}>
            <Text style={styles.factLabel}>Make</Text>
            <Text style={styles.factValue}>{listing.itemBrand ?? "Not listed"}</Text>
          </View>
          <View style={styles.fact}>
            <Text style={styles.factLabel}>Location</Text>
            <Text style={styles.factValue}>{location}</Text>
          </View>
          <View style={[styles.fact, styles.factLast]}>
            <Text style={styles.factLabel}>Listing status</Text>
            <Text style={styles.factValue}>{listing.status}</Text>
          </View>
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={styles.colDescription}>Description</Text>
            <Text style={styles.colQty}>Qty.</Text>
            <Text style={styles.colAmount}>Amount</Text>
          </View>
          <View style={styles.tableRow}>
            <View style={styles.colDescription}>
              <Text style={styles.itemTitle}>{listing.listingTitle}</Text>
              <Text style={styles.itemNote}>Garage listing {listing.secondaryId ?? listing.id.slice(0, 8)}</Text>
            </View>
            <Text style={styles.colQty}>1</Text>
            <Text style={styles.colAmount}>{price}</Text>
          </View>
        </View>

        <View style={styles.totalArea}>
          <View style={styles.approvalNote}>
            <Text style={styles.approvalStrong}>For procurement planning</Text>
            <Text>
              This pro forma invoice summarizes a live marketplace listing for internal review. It is not a bill or purchase agreement.
            </Text>
          </View>
          <View style={styles.totals}>
            <View style={styles.totalRow}><Text>Subtotal</Text><Text>{price}</Text></View>
            <View style={styles.totalRow}><Text>Taxes & delivery</Text><Text>Not included</Text></View>
            <View style={styles.totalRule} />
            <View style={styles.grandTotal}>
              <Text style={styles.grandTotalLabel}>LISTED TOTAL</Text>
              <Text style={styles.grandTotalValue}>{price}</Text>
            </View>
          </View>
        </View>

        <Footer />
      </Page>

      <Page size="LETTER" style={styles.page} wrap>
        <Header />
        <View style={styles.descriptionHeader}>
          <Text style={styles.pageEyebrow}>Equipment details</Text>
          <Text style={styles.pageTitle}>About this listing</Text>
          <Text style={styles.pageIntro}>
            The following description is supplied by the seller and reproduced from the live Garage listing for procurement review.
          </Text>
        </View>

        {description.map((block, index) => {
          if (block.type === "heading") {
            return (
              <Text key={`${block.type}-${index}`} style={styles.descriptionHeading} minPresenceAhead={36}>
                {block.text}
              </Text>
            );
          }

          if (block.type === "list") {
            return (
              <View key={`${block.type}-${index}`} style={styles.descriptionBlock}>
                {block.items.map((item, itemIndex) => (
                  <View key={`${item}-${itemIndex}`} style={styles.listItem}>
                    <Text style={styles.bullet}>—</Text>
                    <Text style={styles.bulletText}>{item}</Text>
                  </View>
                ))}
              </View>
            );
          }

          return (
            <View key={`${block.type}-${index}`} style={styles.descriptionBlock}>
              <Text style={styles.descriptionParagraph}>{block.text}</Text>
            </View>
          );
        })}

        <View style={styles.sourceBox} wrap={false}>
          <Text style={styles.sourceLabel}>Original listing</Text>
          <Link src={source} style={styles.sourceLink}>{source}</Link>
        </View>

        <Footer />
      </Page>
    </Document>
  );
}
