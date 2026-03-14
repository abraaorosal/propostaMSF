const logoImage = `${import.meta.env.BASE_URL}desenrolaai_SF.png`;

export default function BrandLogo({ className = '', size = 'md', caption }) {
  return (
    <div className={`brand-logo brand-logo-${size} ${className}`.trim()}>
      <img src={logoImage} alt="Logo da DESENROLA AI" />
      {caption ? <p>{caption}</p> : null}
    </div>
  );
}
