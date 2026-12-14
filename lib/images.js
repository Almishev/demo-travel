export function hostedDirectly(src) {
  return typeof src === "string" && /^https?:\/\//i.test(src);
}
