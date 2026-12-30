# bra-size-formulas

Lightweight, zero-dependency JavaScript reference library for **international bra size conversions** (US, UK, EU, FR, AU/NZ, JP) and **sister-size scaling**.

Maintained as an open apparel-ergonomics reference by [Breast Calculator](https://breastcalculator.com/).

## Live Interactive Tools

- **Main Bra Size Calculator:** https://breastcalculator.com/
- **International Bra Size Converter (US / UK / EU / FR / AU / JP):** https://breastcalculator.com/tools/bra-size-converter/
- **Sister Size Calculator:** https://breastcalculator.com/tools/sister-size-calculator/
- **1:1 Breast Size Comparison Visualizer:** https://breastcalculator.com/tools/bra-size-visualizer/
- **Methodology & Editorial Review:** https://breastcalculator.com/about/liushan-tao/

## Usage

```js
const { convertBraSize, getSisterSizes } = require('./index');

// Convert US 32DDD to UK, EU, and French sizing
console.log(convertBraSize(32, 'DDD', 'US', 'UK')); // { band: 32, cup: 'E', label: '32E', system: 'UK' }
console.log(convertBraSize(34, 'DD', 'US', 'FR'));  // { band: 90, cup: 'E', label: '90E', system: 'FR' }

// Compute adjacent sister sizes
console.log(getSisterSizes(34, 'D')); // { current: '34D', sisterDown: '32DD', sisterUp: '36C' }
```

## Notes on Sizing Systems

- **US vs. UK divergence:** Both systems match from `AA` through `DD`. Above `DD`, UK sizing progresses `E → F → FF → G → GG → H`, whereas standard US sizing progresses `DDD → G → H → I → J → K`.
- **EU vs. FR bands:** French band numbers are consistently `+15` above European cm bands (for example, `US 34 = EU 75 = FR 90`).
- **JP (JIS L 4006) cup shift:** Japanese sizing uses cm bands matching EU, with cup letters shifted `+1` letter above US/EU (`US 34DD = EU 75E = JP 75F`).
- **Sister-size limits:** Moving one band step (`34D ↔ 32DD`) preserves nominal cup capacity while shifting wire width and strap spacing; jumping two or more steps is generally not recommended for structural support.

## License

MIT — free for educational, pattern-making, and open-source apparel projects.
