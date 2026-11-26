import Link from "next/link";

// Renders an internal Link, external <a>, or <button> depending on props.
export default function Button({
  href,
  external = false,
  variant = "primary",
  children,
  ...rest
}) {
  const className = `btn btn-${variant}`;

  if (href && external) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} className={className} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <button className={className} {...rest}>
      {children}
    </button>
  );
}
