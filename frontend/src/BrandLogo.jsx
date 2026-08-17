export default function BrandLogo({ className = "h-10 w-14", light = false }) {
  return (
    <span className={`relative inline-block shrink-0 overflow-hidden ${className}`}>
      <img
        src="/commercial-connect-logo.png"
        alt="Commercial Connect"
        className={`absolute left-1/2 top-1/2 w-full -translate-x-1/2 -translate-y-1/2 ${light ? "brightness-0 invert" : ""}`}
      />
    </span>
  );
}
