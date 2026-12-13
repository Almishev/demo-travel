export function hostedDirectly(src) {
  return typeof src === "string" && (
    src.includes("images.pexels.com") ||
    src.includes("amazonaws.com") ||
    src.includes("holidayformula.com")
  );
}
