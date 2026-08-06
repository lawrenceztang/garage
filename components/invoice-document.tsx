import {
  Document,
  Image,
  Page,
  Path,
  StyleSheet,
  Svg,
  Text,
  View,
} from "@react-pdf/renderer";

import type { GarageListing } from "@/lib/types";
import { getSpecification } from "@/lib/listing-specifications";

const colors = {
  ink: "#171916",
  muted: "#666B62",
  subtle: "#8B8E87",
  line: "#D8D8D1",
  paper: "#FFFEFA",
  wash: "#F0EFE9",
  signal: "#F97315",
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
  },
  brandLogo: {
    width: 76,
    height: 20,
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
    width: 82,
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
    justifyContent: "flex-end",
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
    marginBottom: 18,
  },
  specificationsSection: {
    marginBottom: 24,
  },
  specificationsGrid: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  specification: {
    width: "50%",
    paddingTop: 7,
    paddingRight: 10,
    paddingBottom: 7,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  specificationRight: {
    paddingRight: 0,
    paddingLeft: 12,
    borderLeftWidth: 1,
    borderLeftColor: colors.line,
  },
  specificationLabel: {
    marginBottom: 2,
    color: colors.subtle,
    fontSize: 6.2,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 0.7,
    textTransform: "uppercase",
  },
  specificationValue: {
    fontSize: 8.3,
    fontFamily: "Helvetica-Bold",
  },
  pageTitle: {
    marginBottom: 8,
    fontSize: 23,
    fontFamily: "Helvetica-Bold",
    letterSpacing: -0.7,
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
  footer: {
    position: "absolute",
    right: 46,
    bottom: 24,
    color: colors.subtle,
    fontSize: 6.5,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 0.65,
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
    <Text
      style={styles.footer}
      fixed
      render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`}
    />
  );
}

function Header() {
  return (
    <>
      <View style={styles.header}>
        <GarageLogo />
      </View>
      <View style={styles.signalRule} />
    </>
  );
}

function GarageLogo() {
  return (
    <Svg viewBox="0 0 707 187" style={styles.brandLogo}>
      <Path d="M47.1968 187C34.531 187 24.6983 184.5 17.6988 179.5C10.6993 174.5 5.86627 167.583 3.19978 158.75C0.533297 149.75 -0.466635 139.333 0.199987 127.5C1.03326 115.667 2.86647 102.917 5.69962 89.25C11.8659 60.25 20.3653 38.1667 31.1979 23C42.1972 7.66667 57.1961 0 76.1949 0C95.8602 0 109.109 5.75 115.942 17.25C122.942 28.75 124.775 45.9167 121.442 68.75H79.9446C81.4445 58.4167 81.7778 50.9167 80.9445 46.25C80.1113 41.5833 77.5281 39.25 73.1951 39.25C68.1954 39.25 63.9457 43.5833 60.4459 52.25C57.1128 60.75 53.5297 74.1667 49.6967 92.5C47.6968 102.333 46.0302 111.5 44.697 120C43.3637 128.333 43.1138 135.083 43.947 140.25C44.947 145.417 47.7801 148 52.4465 148C55.9462 148 58.946 146.25 61.4459 142.75C64.1124 139.25 66.3622 133.167 68.1954 124.5L69.1953 118.75H57.1962L64.1957 85.25L118.442 85.5L109.443 127.5C106.609 141.667 102.11 153.167 95.9435 162C89.7773 170.667 82.5278 177 74.195 181C65.8622 185 56.8628 187 47.1968 187Z" fill={colors.signal} />
      <Path d="M102.554 184.75L168.05 2.5H230.046L220.546 184.75H177.299L180.049 154.75H155.301L145.802 184.75H102.554ZM166.3 119.75H183.049L187.799 79L191.548 44H189.799L179.049 78.5L166.3 119.75Z" fill={colors.signal} />
      <Path d="M229.854 184.75L267.852 2.5H317.349C335.014 2.5 347.513 6.5 354.846 14.5C362.179 22.3333 365.679 32.6667 365.345 45.5C364.845 58.1667 361.762 69.4167 356.096 79.25C350.43 89.0833 343.013 95.6667 333.847 99L333.597 100.75C340.43 103.25 344.43 107.5 345.597 113.5C346.763 119.5 346.263 127.417 344.097 137.25L338.097 166.5C337.431 169.833 336.931 173.333 336.597 177C336.264 180.5 336.014 183.083 335.847 184.75H291.1C290.934 182.417 290.934 179.917 291.1 177.25C291.267 174.417 291.684 171.667 292.35 169L298.1 142C299.1 137 299.516 132.583 299.35 128.75C299.183 124.75 297.1 122.75 293.1 122.75H287.101L274.351 184.75H229.854ZM294.6 87.75H299.6C304.933 87.75 309.349 84.75 312.849 78.75C316.515 72.75 318.515 64.8333 318.848 55C319.015 50 318.015 46.5833 315.849 44.75C313.682 42.75 310.682 41.75 306.849 41.75H304.099L294.6 87.75Z" fill={colors.signal} />
      <Path d="M343.993 184.75L409.489 2.5H471.485L461.985 184.75H418.738L421.488 154.75H396.74L387.24 184.75H343.993ZM407.739 119.75H424.488L429.237 79L432.987 44H431.237L420.488 78.5L407.739 119.75Z" fill={colors.signal} />
      <Path d="M523.483 187C510.817 187 500.985 184.5 493.985 179.5C486.986 174.5 482.153 167.583 479.486 158.75C476.82 149.75 475.82 139.333 476.486 127.5C477.32 115.667 479.153 102.917 481.986 89.25C488.152 60.25 496.652 38.1667 507.484 23C518.483 7.66667 533.482 0 552.481 0C572.146 0 585.396 5.75 592.228 17.25C599.228 28.75 601.061 45.9167 597.728 68.75H556.231C557.731 58.4167 558.064 50.9167 557.231 46.25C556.398 41.5833 553.814 39.25 549.481 39.25C544.482 39.25 540.232 43.5833 536.732 52.25C533.399 60.75 529.816 74.1667 525.983 92.5C523.983 102.333 522.317 111.5 520.983 120C519.65 128.333 519.4 135.083 520.233 140.25C521.233 145.417 524.066 148 528.733 148C532.233 148 535.232 146.25 537.732 142.75C540.399 139.25 542.648 133.167 544.482 124.5L545.482 118.75H533.482L540.482 85.25L594.728 85.5L585.729 127.5C582.896 141.667 578.396 153.167 572.23 162C566.064 170.667 558.814 177 550.481 181C542.148 185 533.149 187 523.483 187Z" fill={colors.signal} />
      <Path d="M587.008 184.75L625.006 2.5H707L699.251 41.75H660.253L653.754 73.5H688.751L681.002 110H646.254L638.755 145.5H677.252L669.253 184.75H587.008Z" fill={colors.signal} />
    </Svg>
  );
}

type InvoiceDocumentProps = {
  listing: GarageListing;
  heroImage?: string | null;
  issuedAt: string;
};

export function InvoiceDocument({ listing, heroImage, issuedAt }: InvoiceDocumentProps) {
  const issueDate = new Date(issuedAt);

  const invoiceNumber = `GRG-${listing.secondaryId ?? listing.id.slice(0, 8).toUpperCase()}`;
  const price = formatCurrency(listing.sellingPrice);
  const description = parseDescription(listing.listingDescription);
  const location = listing.address?.state ? `${listing.address.state}, USA` : "United States";
  const mileage = getSpecification(listing.specifications, "mileage") ?? "Not listed";
  const pumpSize = getSpecification(listing.specifications, "pump_size") ?? "Not listed";
  const tankSize = getSpecification(listing.specifications, "tank_size") ?? "Not listed";

  return (
    <Document
      title={`${listing.listingTitle} — Invoice`}
      author="Garage"
      subject={`Invoice for Garage listing ${listing.id}`}
      creator="Garage Invoice Generator"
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
            <Text style={styles.factLabel}>Mileage</Text>
            <Text style={styles.factValue}>{mileage}</Text>
          </View>
          <View style={styles.fact}>
            <Text style={styles.factLabel}>Pump size</Text>
            <Text style={styles.factValue}>{pumpSize}</Text>
          </View>
          <View style={styles.fact}>
            <Text style={styles.factLabel}>Tank size</Text>
            <Text style={styles.factValue}>{tankSize}</Text>
          </View>
          <View style={[styles.fact, styles.factLast]}>
            <Text style={styles.factLabel}>Location</Text>
            <Text style={styles.factValue}>{location}</Text>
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
        <View style={styles.specificationsSection} wrap={false}>
          <Text style={styles.pageTitle}>Specifications</Text>
          <View style={styles.specificationsGrid}>
            {listing.specifications.map((specification, index) => (
              <View
                key={specification.key}
                style={[
                  styles.specification,
                  index % 2 === 1 ? styles.specificationRight : {},
                ]}
              >
                <Text style={styles.specificationLabel}>{specification.label}</Text>
                <Text style={styles.specificationValue}>{specification.value}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={styles.descriptionHeader}>
          <Text style={styles.pageTitle}>Listing description</Text>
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

        <Footer />
      </Page>
    </Document>
  );
}
