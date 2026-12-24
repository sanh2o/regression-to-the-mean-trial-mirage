function erf(x) {
  const s = x < 0 ? -1 : 1; x = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * x);
  const y = 1 - (((((1.061405429*t - 1.453152027)*t) + 1.421413741)*t - 0.284496736)*t + 0.254829592)*t * Math.exp(-x*x);
  return s * y;
}
export function stdNormPdf(z) { return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI); }
export function stdNormCdf(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }
export function inverseMills(z) {
  const tail = Math.max(1e-12, 1 - stdNormCdf(z));
  return stdNormPdf(z) / tail;
}
export function rtmDropSigma(rho, cutoffZ = 1.5) {
  return (1 - rho) * inverseMills(cutoffZ);
}
export function rtmDropUnits(rho, cutoffZ, sd) {
  return rtmDropSigma(rho, cutoffZ) * sd;
}
