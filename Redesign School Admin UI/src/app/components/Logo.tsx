interface LogoProps {
  darkMode: boolean;
  maxWidth?: string;
  maxHeight?: string;
  className?: string;
}

export function Logo({ darkMode, maxWidth = "200px", maxHeight = "80px", className = "" }: LogoProps) {
  const logoPath = darkMode ? "/GDSLogoDark.jpeg" : "/GDSLogoLight.jpeg";

  return (
    <img
      src={logoPath}
      alt="Global Discovery Schools"
      className={className}
      style={{ maxWidth, maxHeight, height: "auto", width: "auto", objectFit: "contain", display: "block" }}
    />
  );
}
