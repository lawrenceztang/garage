type BrandProps = {
  compact?: boolean;
};

export function Brand({ compact = false }: BrandProps) {
  return (
    <span className="brand" aria-label="Garage Invoice Desk">
      <span className="brand-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span className="brand-name">garage</span>
      {!compact && (
        <>
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-product">Invoice Desk</span>
        </>
      )}
    </span>
  );
}
