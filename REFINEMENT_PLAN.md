# HomeAfford MVP Refinement Plan

**Created:** 2026-04-12 22:30 UTC (Overnight Employee)
**Status:** Ready for Kofi dispatch
**Estimated Time:** 2-3 hours

## Issues Found

### Build Errors (P0 - Blocking)
1. **Tailwind v4 PostCSS config** — Need to install `@tailwindcss/postcss` and update config
2. **TypeScript unused imports** — Fixed (React imports removed from App.tsx and Calculator.tsx)
3. **PostCSS config format** — Renamed to `.cjs` (fixed)

### Calculation Logic Issues (P0 - Core Functionality)
Current formula: `maxHousePrice = income * 4 - debts + downPayment`

This is **fundamentally wrong**. Real mortgage affordability uses:
- **DTI (Debt-to-Income) ratio**: 28% front-end, 36% back-end
- **Monthly payment calculation**: M = P[r(1+r)^n]/[(1+r)^n-1]
- **Property taxes, insurance, PMI**

### Missing Features (P1)
- [ ] Monthly payment breakdown (P&I, taxes, insurance, PMI)
- [ ] DTI ratio display
- [ ] Loan term selector (15yr, 30yr)
- [ ] Property tax estimate (default 1.2% of home value)
- [ ] Home insurance estimate (default 0.35% of home value)
- [ ] PMI calculation if down payment < 20%

### SEO Issues (P2)
- [ ] Meta description
- [ ] Open Graph tags
- [ ] Proper title: "HomeAfford - South African Mortgage Affordability Calculator"
- [ ] Structured data (optional)

## Recommended Fix Approach

### Phase 1: Build Fixes (30 min)
```bash
cd micro-app-factory/builds/homeafford
npm install @tailwindcss/postcss @tailwindcss/vite
```

Update `postcss.config.cjs`:
```javascript
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};
```

Update `vite.config.ts`:
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

### Phase 2: Calculator Logic (1-2 hours)
Implement proper mortgage math:
1. Calculate max monthly payment based on DTI (28% of gross income - existing debts)
2. Use amortization formula: M = P[r(1+r)^n]/[(1+r)^n-1]
3. Solve backwards for P (principal) from M (monthly payment)
4. Add property tax (1.2%), insurance (0.35%), PMI if needed
5. Display full breakdown

### Phase 3: UX Polish (30 min)
- Input validation with helpful error messages
- ZAR currency formatting (South African Rand)
- Mobile keyboard types (inputMode="decimal")
- Results update on input change (live calculation)
- Add "Reset" button

## Dispatch Brief for Kofi

```
Task: HomeAfford MVP Refinement
Location: /root/.openclaw/workspace/micro-app-factory/builds/homeafford
Priority: P1 (production deployment prep)

1. Fix Tailwind v4 build errors (install @tailwindcss/postcss, @tailwindcss/vite)
2. Implement proper mortgage calculation using DTI ratios and amortization formula
3. Add monthly payment breakdown showing: P&I, property tax, insurance, PMI
4. Add loan term selector (15yr/30yr)
5. Format all values in ZAR (South African Rand)
6. Add SEO meta tags to index.html

Reference: REFINEMENT_PLAN.md in project root

Time estimate: 2-3 hours
Branch: main (or create feature/refinement)
```

## Notes

- Built by Kofi on 2026-04-11 in ~3 hours
- Current state: MVP with broken build and wrong calculation formula
- Market: South African home buyers (18K searches/mo)
- Monetization potential: $200-500/mo via affiliate links (Bond originators: BetterBond, Ooba)

## Tomorrow's Priority

Dispatch Kofi with this brief after TAAFT OAuth verification.
