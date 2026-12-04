## Verdict

Brown, Cederburg, and O'Doherty (*Journal of Financial Economics*, 2017, Vol. 126(3), pp. 689–712; SSRN 2799288; winner of the 2018 TIAA Paul A. Samuelson Award) overturn the standard binary rule of thumb for choosing **Traditional (pre-tax)** versus **Roth (post-tax)** retirement accounts. Conventional advice compares today's marginal tax rate to your *expected* retirement rate—pushing low earners to 100% Roth and high earners to 100% Traditional. Once you jointly model **progressive tax brackets** and **uncertainty over future legislative tax schedules** (bootstrapped from 1913–2015 U.S. tax-rate changes), two opposing hedging forces emerge: Traditional accounts hedge *investment risk* (poor returns drop you into lower brackets) and manage current bracket cutoffs, while Roth accounts hedge *future tax-schedule risk* (which is widest at long horizons and high income brackets). The paper's most useful takeaway is its simple two-step heuristic (`Sec. 5.2`): invest **100% Roth** if you are in the lowest tax bracket, and otherwise put **`(Age + 20)%` in Traditional** and the rest in Roth—capturing nearly the full welfare gain of complex optimization (median loss just `3 bps/yr`). The main caveats are structural: the model is a **two-period lump-sum** abstraction (no multi-year retirement withdrawal optimization or Roth conversion ladders), calibrates future tax volatility as a demeaned random walk over 1913–2015 (including wartime top-rate swings up to `94%`, which may overstate modern tax-rate variance for high earners), and uses pre-2017 TCJA brackets alongside U.S.-only IID equity returns.

> [!TIP] The Paper's Practical Roth vs. Traditional Rule (`Sec. 5.2, p. 32`)
> 1. **In a low current tax bracket** (e.g., `10%` or `15%` under the 2015 schedule; taxable income below `$50,000` MFJ): invest **100% in Roth** to lock in the low rate.
> 2. **Otherwise:** allocate **`(Age + 20)%` to Traditional** and **`(80 - Age)%` to Roth** (e.g., `55%` Trad / `45%` Roth at age 35; `75%` Trad / `25%` Roth at age 55), subject to contribution and eligibility limits.

## Claims vs. Evidence

| Claim | Basis in Paper | Strength & Caveats |
| --- | --- | --- |
| Under a *known*, progressive tax schedule, Traditional accounts naturally hedge market risk while Roth mainly helps low earners | Poor market returns push Traditional withdrawals into lower retirement brackets (`Fig. 5`: at `$66.5k` income, `25%` chance of low bracket in bad markets vs. `11%` high bracket in booms); high earners use Traditional exclusively when rates are certain `(Sec. 4.1, Figs. 4–5)` | **Strong** — Clean, exact economic insight often missed by flat-rate asset-location models (e.g., Shoven & Sialm 2003; Dammon et al. 2004). |
| Adding future tax-schedule uncertainty causes **young, high-income** savers to shift meaningfully into Roth accounts | Historical 1913–2015 U.S. rate volatility rises steeply with income (`30-yr SD`: `9.7%` low, `14.0%` mid, `19.2%` high; `90%` top-bracket interval `5.1%`–`69.1%`, `Table 2`). Ignoring tax uncertainty costs up to `0.68%/yr` (10-yr) and `2.10%/yr` (30-yr) in equivalent annual fees for high earners `(Sec. 4.2–4.3, Figs. 6–9)` | **Moderate-to-Strong (sensitive to tax-process calibration)** — Mechanism is rock solid, even with *zero* expected tax drift. However, bootstrapping demeaned 1913–2015 annual jumps as a random walk (`Sec. 3.3.2`) gives `1.7%` odds of `80–100%` top rates (`Table 3`), which may exaggerate tail tax risk relative to post-1986 fiscal politics—though ignoring *upward* fiscal drift biases the other way. |
| Access to Roth accounts (especially Roth 401(k)/403(b) without income caps) delivers large welfare gains across *all* income levels | Traditional-only savers would pay up to `0.25%`–`0.68%/yr` (10-yr) and up to `2.0%+/yr` (30-yr) for Roth access; at `$25k` future income, `$25k` and `$250k` earners pay the exact same `0.25%/yr` fee `(Sec. 4.4, Fig. 10)` | **Strong** — Holds under realistic contribution limits (`IRA only`, `401(k)+IRA`, `Roth 401(k)+IRA`, `$50k` multi-plan, `Sec. 5.1, Figs. 11–12`), where Roth also provides a higher *effective* post-tax contribution cap. |
| A simple `100% Roth` (low bracket) / `(Age + 20)%` Traditional heuristic closely approximates full optimization | Across all tested current/future incomes and constraints, median (mean) fee gap vs. full optimization is `3 bps/yr` (`6 bps/yr`); max fee is `0.06%–0.21%/yr` (30-yr unconstrained) and `0.16%–0.31%/yr` (10-yr; `0.36%` IRA-only) `(Sec. 5.2, Table 4, Fig. 13)` | **Strong within model; adjust in practice for bracket cliffs & conversions** — Captures `65%+` of full diversification gains even in the worst-case cells, though it under-allocates to Roth for households with high guaranteed pensions (`$75k+`) or binding IRA-only caps (`p. 31`). |
| Equity vs. bond allocation can safely be kept identical across Traditional and Roth accounts | Relaxing $\phi_{\text{Roth}} = \phi_{\text{Trad}}$ is worth at most `4.3 bps/yr` (rarely above `2.0 bps/yr`), and tax uncertainty barely shifts equity weights `(Sec. 4.2, Fig. 8, Footnote 18)` | **Moderate** — True inside a 2-account (Trad + Roth) universe with no taxable brokerage account; once a **fully taxable brokerage account** enters, classic asset-location rules (bonds vs. stocks across taxable vs. tax-advantaged) still matter. |

## Core Idea & Key Mechanics

### 1. The two-period progressive-tax model with stochastic tax schedules

An investor with CRRA power utility $u(c_t) = \frac{c_t^{1-\gamma} - 1}{1-\gamma}$ ($\gamma = 5$, $\beta = 0.99$, horizon $T \in \{10, 30\}$ years) receives pre-tax working income $e_0$ in `[$25k, $250k]` and guaranteed pre-tax retirement income $e_T$ in `{$25k, $50k, $75k}` (modeling Social Security, pensions, or rental income; `Sec. 3.1–3.2, Table 1`). She chooses Traditional savings $s_{\text{Trad}} \ge 0$, Roth savings $s_{\text{Roth}} \ge 0$, and stock weight $\phi_{\text{Trad}} = \phi_{\text{Roth}} \in [0,1]$ `(Eqs. 5–12)`:

$$
\max_{s_{\text{Roth}},\, s_{\text{Trad}},\, \phi} \; u(c_0) + \beta^T \mathbb{E}\bigl[u(c_T)\bigr]
$$

subject to after-tax consumption today and in retirement `(Eqs. 4, 6–7)`:

$$
c_0 = \mathcal{T}(e_0 - s_{\text{Trad}},\, \tau_0) - s_{\text{Roth}}, \qquad
c_T = \mathcal{T}\!\left(e_T + s_{\text{Trad}} G_T,\; \tilde{\tau}_T\right) + s_{\text{Roth}} G_T
$$

where $G_T = 1 + r_{f,T} + \phi(\tilde{r}_{m,T} - r_{f,T})$ is the gross $T$-year portfolio return ($r_f = 2\%$/yr real; $\tilde{r}_{m,T}$ from 1,000,000 IID monthly CRSP excess-return bootstrap draws `1926–2015`, `Sec. 3.3.1`), and $\mathcal{T}(I_t, \tau_t)$ maps taxable income $I_t$ through a **3-tier progressive tax schedule** `(Eqs. 2–3)` with constant real cutoffs $\Gamma_1$ = `$50k` and $\Gamma_2$ = `$100k` and starting 2015 MFJ rates $\tau_0 = \{15\%, 25\%, 33\%\}$.

```mermaid
flowchart LR
  TaxHist["US MFJ Tax Rates (1913-2015): 102 Demeaned Annual Changes"] --> TaxBoot["1,000,000 Future Tax Schedules (Weakly Progressive, 0-100%)"]
  MktHist["US CRSP Excess Returns (1926-2015) + 2% Real rf"] --> MktBoot["1,000,000 T-Year Return Draws"]
  TaxBoot --> Opt["CRRA Expected Utility Max (s_Trad, s_Roth, phi)"]
  MktBoot --> Opt
  Opt --> Rule["Heuristic: 100% Roth if Low Bracket; Else (Age+20)% Trad / Rest Roth"]
```

### 2. Why BOTH accounts belong in the same portfolio

| Economic Force | Favored Account | Mechanism in the Model |
| --- | --- | --- |
| **Low current tax bracket** (`I_0 < $50k`) | **Roth (`100%`)** | Locks in the `15%` floor; avoids Traditional growth pushing retirement withdrawals into `25%`+ brackets `(Sec. 4.1)`. |
| **Income just above a bracket cutoff** (`$50k` or `$100k`) | **Traditional** | Deducting dollar-for-dollar keeps current taxable income at the kink, avoiding the higher current marginal bracket `(Sec. 4.1, p. 18–19)`. |
| **Investment-return hedging** | **Traditional** | Under progressive taxes, bad market outcomes lower taxable withdrawals and marginal tax rates simultaneously, cushioning low-consumption states `(Fig. 5)`. |
| **Legislative tax-schedule risk** | **Roth** | Future rates are far more volatile over 30 years and in the top bracket (`SD 19.2%` vs. `9.7%` low bracket, `Table 2`). Roth eliminates unrewarded tax-rate variance in high-tax states `(Table 3)`. |
| **High guaranteed retirement income (`e_T`)** | **Roth** | Pensions/Social Security fill low brackets first, pushing Traditional withdrawals into the volatile top bracket (if `e_T > $100k`, optimal is `100%` Roth, `p. 21`). |
| **Binding contribution caps (IRA-only / 401(k))** | **Roth** | A `$1` Roth cap shelters more *after-tax* retirement wealth than a `$1` Traditional cap `(Sec. 5.1, p. 31)`. |

## How It Fits the Field

- **Versus classic flat-tax asset-location literature (Shoven & Sialm 2003; Dammon, Spatt, & Zhang 2004; Garlappi & Huang 2006; Huang 2008):** Under a known, flat tax rate with non-binding limits, Traditional and Roth accounts are mathematically identical, so prior literature focused on *taxable vs. tax-deferred* asset location. Brown et al. show that once realistic **progressivity + legislative tax uncertainty** enter, the Traditional-vs.-Roth split itself carries first-order welfare stakes (up to `2.10%/yr` equivalent fee).
- **Versus Lachance (2013):** Lachance also studies Roth vs. Traditional under tax risk, but without risky equity assets—missing Traditional accounts' **market-performance hedging** benefit in progressive brackets (`Footnote 6`).
- **Relation to Cederburg's later international-markets trilogy ([Stocks for the Long Run?](../anarkulova-2022-stocks-long-run/), [The Safe Withdrawal Rate](../anarkulova-2025-safe-withdrawal-rate/), & [Beyond the Status Quo](../anarkulova-2025-beyond-status-quo/)):** This 2017 paper addresses the *tax-location* dimension of retirement planning rather than international asset-class returns, and interestingly still relies on **U.S.-only CRSP monthly IID resampling** (`Sec. 3.3.1`, where 30-year equity returns have a 1st percentile of `-5%` and median `+1,041%`, `Table 2`). Under the fatter left tails of Anarkulova et al.'s later 39-country dataset (and the tighter pre-tax safe withdrawal rates in *The Safe Withdrawal Rate*), Traditional accounts' downside market-hedging role would become somewhat stronger in poor equity states, while compounding pre-tax withdrawal risk with uncertain future tax brackets makes Roth/Traditional diversification even more practically relevant.
- **When to use / trust this paper:** Ideal framework when deciding how to split 401(k)/IRA contributions between Traditional and Roth—especially for **young high-income professionals** tempted to go `100%` Traditional solely because they sit in a high marginal bracket today, and for households with sizable pensions/Social Security (`e_T`) or long horizons (`20–30+` years).
- **When to be skeptical / adapt the heuristic:** Adjust away from `(Age + 20)%` Traditional if (i) you plan an **early retirement / Roth conversion ladder** (low-income gap years before Social Security make Traditional contributions + low-bracket conversions strictly more valuable than modeled here; `Sec. 3.4, Footnote 17`), (ii) you face a sharp **state income tax arbitrage** (working in a high-tax state and retiring to a zero-tax state strongly favors Traditional), (iii) you expect a strong **upward fiscal drift** in tax rates (favors more Roth than the zero-drift bootstrap), or (iv) you are near a sharp bracket/phaseout cliff (e.g., ACA subsidies, NIIT, or current `24%` → `32%` jump).

## Digging Deeper

<details>
<summary>Notation &amp; Symbol Glossary</summary>

| Symbol | Meaning | Base Value / Notes |
| --- | --- | --- |
| $c_0, c_T$ | Real consumption today ($t=0$) and in retirement ($t=T$) | `Eqs. (6–7)` |
| $e_0, e_T$ | Pre-tax working income and guaranteed pre-tax retirement income | $e_0$ in `[$25k, $250k]`; $e_T$ in `{$25k, $50k, $75k}` `(Table 1)` |
| $s_{\text{Trad}}, s_{\text{Roth}}$ | Pre-tax (Traditional) and post-tax (Roth) retirement savings | $s_{\text{Trad}}, s_{\text{Roth}} \ge 0$; constrained in `Sec. 5.1` |
| $\phi_{\text{Trad}}, \phi_{\text{Roth}}$ | Portfolio equity weights in Traditional and Roth accounts | Constrained $\phi_{\text{Trad}} = \phi_{\text{Roth}}$ (relaxing worth $\le 4.3$ bps/yr, `Fn. 18`) |
| $\gamma, \beta$ | CRRA relative risk aversion and annual subjective discount factor | $\gamma = 5$ (checked $\gamma = 2$, `Fn. 10`); $\beta = 0.99$ `(Table 1)` |
| $T$ | Investment horizon until retirement consumption | $T \in \{10, 30\}$ years (corresponding to ages `55` and `35` in `Sec. 5.2`) |
| $\Gamma_1, \Gamma_2$ | Real taxable-income cutoffs separating low, middle, and high tax tiers | `$50,000` and `$100,000` (2013/2015 USD, MFJ) `(Table 1)` |
| $\tau_t = \{\tau_{L,t}, \tau_{M,t}, \tau_{H,t}\}$ | Progressive marginal tax rates in year $t$ | Initial $\tau_0 = \{15\%, 25\%, 33\%\}$; future $\tilde{\tau}_T$ bootstrapped from `1913–2015` |
| $\mathcal{T}(I_t, \tau_t)$ | After-tax income mapping taxable income $I_t$ through 3 progressive tiers | Piecewise-linear progressive tax function `(Eq. 3)` |
| $r_{f,T}, \tilde{r}_{m,T}$ | $T$-year real riskless bond return and bootstrapped stock market return | $r_f = 2\%$/yr real; CRSP excess returns `1926–2015` `(Sec. 3.3.1)` |

</details>

<details>
<summary>Assumptions, Edge Cases &amp; Failure Modes</summary>

- **Two-period static structure (`Sec. 3.1, 3.4`):** All savings are invested once at $t = 0$ and liquidated/consumed in a single period $t = T$. This omits lifecycle income trajectories, periodic contributions, and—most importantly—**multi-year retirement withdrawal optimization** (strategically blending Traditional withdrawals up to low bracket ceilings with tax-free Roth withdrawals on top each year).
- **Random-walk tax bootstrap over 1913–2015 (`Sec. 3.3.2, Fig. 2`):** Year-$t$ tax rates add demeaned IID historical annual rate changes from `1913–2015` (reflecting massive WWI/WWII/1950s surges, e.g., `$250k` bracket ranging `1%` to `62%` and top bracket `7%` to `94%`), with weak progressivity enforced and `[0%, 100%]` bounds. Treating 1913–1986 structural rate shifts as permanent IID random-walk increments produces huge 30-year dispersion (`90%` interval `5.1%`–`69.1%` for $\tilde{\tau}_{H,T}$, `Table 2`)—and a 5-year block bootstrap makes tax risk even larger (`Footnote 14`). Conversely, demeaning removes any secular upward drift from rising federal debt/entitlements.
- **Independence between stock returns and tax rates (`Sec. 3.3.2, p. 15`):** Stock returns and tax-rate changes are drawn independently. If tax hikes correlate positively with strong markets/economic booms, Traditional gains an extra edge; if tax hikes occur during fiscal crises alongside poor markets, Roth becomes even more valuable.
- **Omitted institutional features (`Sec. 3.4`):** No **Roth conversion option** during low-income / early-retirement years (`Footnote 17` argues holding a mix of Traditional and Roth already captures the most valuable early-dollar conversion tranches), no **Required Minimum Distributions (RMDs)** forcing taxable Traditional withdrawals, no **early-withdrawal liquidity** advantage of Roth IRA contributions, no **Social Security taxation torpedo**, no **state/local income taxes**, and no **estate/bequest tax differences**.
- **Constrained overflow account modeled as after-tax 401(k) (`Sec. 5.1, p. 27`):** When IRA/401(k) caps bind, extra savings go into a proxy *after-tax 401(k)* (gains taxed as ordinary income at $T$, full loss deduction) rather than a standard taxable brokerage account with preferential long-term capital gains and qualified dividend rates.
- **Pre-TCJA 2015 tax brackets:** Brackets (`15% / 25% / 33%` at `$50k / $100k`) reflect 2015 law prior to the 2017 Tax Cuts and Jobs Act (`12% / 22% / 24% / 32%` with wider brackets); while exact dollar cutoffs shift, the qualitative mechanics and `(Age + 20)%` heuristic generalize cleanly.

</details>

<details>
<summary>Key Quantitative Results (Tables 2, 3, 4 &amp; Figs. 9–13)</summary>

#### Bootstrapped 10-Year & 30-Year Return and Tax-Rate Distributions (`Table 2`)

| Variable | Horizon | Mean | SD | 5th Pct | Median | 95th Pct | 99th Pct |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Stock return $\tilde{r}_{m,T}$** | `10 yr` | `164%` | `165%` | `-15%` | `124%` | `481%` | `747%` |
| **Low tax rate $\tilde{\tau}_{L,T}$** | `10 yr` | `14.9%` | `5.9%` | `5.2%` | `15.0%` | `25.2%` | `31.0%` |
| **Mid tax rate $\tilde{\tau}_{M,T}$** | `10 yr` | `24.8%` | `8.7%` | `10.3%` | `24.9%` | `39.2%` | `45.9%` |
| **High tax rate $\tilde{\tau}_{H,T}$** | `10 yr` | `33.5%` | `12.1%` | `13.2%` | `33.5%` | `54.0%` | `64.5%` |
| **Stock return $\tilde{r}_{m,T}$** | `30 yr` | `1,789%` | `2,465%` | `105%` | `1,041%` | `5,952%` | `11,610%` |
| **Low tax rate $\tilde{\tau}_{L,T}$** | `30 yr` | `14.6%` | `9.7%` | `0.0%` | `14.0%` | `31.9%` | `40.0%` |
| **Mid tax rate $\tilde{\tau}_{M,T}$** | `30 yr` | `24.8%` | `14.0%` | `2.3%` | `24.2%` | `49.0%` | `60.0%` |
| **High tax rate $\tilde{\tau}_{H,T}$** | `30 yr` | `35.4%` | `19.2%` | `5.1%` | `34.4%` | `69.1%` | `85.3%` |

#### Hedging Extreme Tax Regimes — `$130k` Current / `$50k` Retirement Income, 30-Yr Horizon (`Table 3`)

| Realized Top Tax Rate $\tilde{\tau}_{H,T}$ | Freq. | Median Cons. (Ignores Tax Unc.) | Median Cons. (Considers Tax Unc.) | 10th Pct Cons. (Ignores vs. Considers) |
| --- | --- | --- | --- | --- |
| **Unconditional** | `100.0%` | `$174.1k` | **`$190.3k`** | `$77.6k` vs. **`$82.3k`** |
| **0–20%** | `22.6%` | `$230.5k` | `$211.8k` | `$97.2k` vs. `$91.5k` |
| **20–40%** | `38.4%` | `$190.0k` | `$195.3k` | `$85.2k` vs. `$84.4k` |
| **40–60%** | `28.3%` | `$151.9k` | **`$179.8k`** | `$74.5k` vs. **`$78.3k`** |
| **60–80%** | `9.0%` | `$113.4k` | **`$164.8k`** | `$63.2k` vs. **`$71.9k`** |
| **80–100%** | `1.7%` | `$69.4k` | **`$149.0k`** | `$44.8k` vs. **`$64.5k`** |

#### Maximum Annual Equivalent Fee Lost by Using the `(Age + 20)%` Rule vs. Full Optimization (`Table 4`)

| Constraint Regime | 10-Yr (`$25k` / `$50k` / `$75k` future) | 30-Yr (`$25k` / `$50k` / `$75k` future) |
| --- | --- | --- |
| **Unconstrained** | `0.16%` / `0.21%` / `0.31%` | `0.06%` / `0.14%` / `0.21%` |
| **IRA only (`$11k` cap)** | `0.13%` / `0.36%` / `0.31%` | `0.03%` / `0.14%` / `0.23%` |
| **IRA + Trad 401(k)** | `0.16%` / `0.21%` / `0.31%` | `0.06%` / `0.14%` / `0.21%` |
| **IRA + Trad/Roth 401(k)** | `0.16%` / `0.21%` / `0.31%` | `0.06%` / `0.14%` / `0.21%` |
| **`$50k` Trad/Roth limit** | `0.16%` / `0.21%` / `0.31%` | `0.06%` / `0.14%` / `0.21%` |

- **Value of considering tax uncertainty (`Figs. 9, 11–12`):** Reaches `0.68%/yr` (10-yr) and `2.10%/yr` (30-yr) for unconstrained high earners; remains up to `1.16%` (IRA only) and `1.25%/yr` (IRA + Trad 401(k)) at 30 years just below the Roth IRA phase-out (`$183k–$193k`).

</details>

<details>
<summary>Open Questions &amp; Broader Context</summary>

- **Structural tax-regime risk (`Sec. 6, p. 33`):** Beyond bracket rate shifts, tax diversification also hedges structural tax reform: a switch toward a national **consumption tax (VAT)** would favor Traditional accounts (since Roth savers already paid income tax and would then pay VAT on spending), whereas a **flat income tax** would erode Traditional's progressive-bracket hedge and favor Roth.
- **Dynamic multi-period decumulation & Roth conversions:** Extending this tax-uncertainty framework to a full multi-period lifecycle (with sequential contributions, taxable brokerage accounts, RMDs, Social Security taxability, and opportunistic Roth conversions during low-income years) remains an active frontier in household finance.
- **Re-testing under global non-IID returns:** Updating the asset-return engine from U.S. IID CRSP draws to Cederburg's later 39-country block-bootstrap distribution (`anarkulova-2022-stocks-long-run` / `anarkulova-2025-beyond-status-quo`) would clarify how much stronger Traditional's progressive downside hedge becomes when severe multi-decade equity drawdowns are possible.

</details>
