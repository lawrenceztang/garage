type BrandProps = {
  compact?: boolean;
};

export function Brand({ compact = false }: BrandProps) {
  return (
    <span className="brand" aria-label="Garage Invoice Generator">
      {/* Garage's official current wordmark. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="brand-logo" src="/garage-logo.svg" alt="Garage" />
      {!compact && (
        <>
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-product">Invoice generator</span>
        </>
      )}
    </span>
  );
}
