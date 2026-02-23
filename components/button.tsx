type ButtonProps = {
    variant?: "primary" | "outline" | "ghost"; 
    type?: "button" | "submit" | "reset";
    onClick?: () => void;
    children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;



export default function Button({
    variant = "primary",
    type = "button",
    onClick,
    children,
    className,
    ...rest
}: ButtonProps) {
    return (
        <button type={type} className={`button button--${variant} ${className ?? ""}`} onClick={onClick} {...rest}>
            {children}
        </button>
    );
}