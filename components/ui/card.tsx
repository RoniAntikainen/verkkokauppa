export type CardVariant ="testi" | "testi2";

type CardProps = {
  title: string;
  variant?: CardVariant
  children: React.ReactNode;
  action?: React.ReactNode;
};

export default function Card({ title, children, action, variant="testi" }: CardProps) {
    return (
        <div className={`card card--${variant}`}>
            <h3 className="card__title">{title}</h3>
            <div className="card__content">
                {children}
            </div>
            {action ?<div className="card__actions">{action}</div> : null}
        </div>
    )
}


