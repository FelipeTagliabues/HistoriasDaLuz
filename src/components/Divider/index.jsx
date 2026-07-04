import "./divider.styles.css";

export function Divider({ variant = "default" }) {
  return (
    <span
      className={`linha ${variant === "inferior" ? "linha_inferior" : ""}`}
    ></span>
  );
}
