//VERSION=3
/*
 * Sentinel-2 L2A: Automated Water Extraction Index (shadow variant).
 * Feyisa et al. (2014), Remote Sensing of Environment, 140, 23-35.
 * DOI: 10.1016/j.rse.2013.08.029
 * Inputs: bottom-of-atmosphere reflectance.
 * Positive index values are visualized in blue; display range: 0 to 0.5.
 * Values above 0.5 saturate at maximum blue, rather than being excluded.
 * This is a revised visualization, not a reconstruction of historical settings.
 * It does not perform cloud screening or calculate water surface area.
 */
const DISPLAY_MAX = 0.5;

function setup() {
  return {
    input: [{
      bands: ["B02", "B03", "B08", "B11", "B12", "dataMask"],
      units: "REFLECTANCE"
    }],
    output: { bands: 4, sampleType: "AUTO" }
  };
}

function evaluatePixel(sample) {
  const aweish = sample.B02 + 2.5 * sample.B03
    - 1.5 * (sample.B08 + sample.B11) - 0.25 * sample.B12;
  const blue = Math.max(0, Math.min(1, aweish / DISPLAY_MAX));
  return [0, 0, blue, sample.dataMask];
}
