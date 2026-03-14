import Icon from './Icon';

export default function FeatureCard({
  icon,
  eyebrow,
  title,
  description,
  items = [],
  className = '',
}) {
  return (
    <article className={`feature-card ${className}`.trim()} data-reveal>
      <div className="feature-card-head">
        {icon ? (
          <div className="feature-card-icon">
            <Icon name={icon} />
          </div>
        ) : null}

        <div>
          {eyebrow ? <span className="feature-card-eyebrow">{eyebrow}</span> : null}
          <h3>{title}</h3>
        </div>
      </div>

      {description ? <p>{description}</p> : null}

      {items.length ? (
        <div className="feature-card-tags">
          {items.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      ) : null}
    </article>
  );
}
