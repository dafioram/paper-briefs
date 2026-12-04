## Verdict

Anarkulova, Cederburg, and O'Doherty (*Journal of Financial Economics*, 2022, Vol. 143(1), pp. 409–433; SSRN 3594660) challenge the classic *"stocks for the long run"* orthodoxy (Siegel 2014; Fama & French 2018a) by assembling a **39-developed-country, 1841–2019** dataset (`31,994` country-months, `87.0%` coverage of the developed era) and running a 1,000,000-draw stationary block bootstrap (mean block `b = 120` months). Their core empirical finding is decisive: **domestic buy-and-hold equities are far riskier over 30 years than U.S. history implies**, with a **`12.1%` probability of losing real purchasing power** over 30 years (vs. `1.2%` in U.S. data and `3.0%` in U.K. data) and catastrophic left-tail payoffs (`$0.14` at the 1st percentile and `$0.47` at the 5th on a `$1.00` investment). The paper's main limitation is deliberate scope: it models **single-country domestic stocks only** (no international equity diversification) and tests portfolio choice against either a *hypothetical* `0%`-real-yield inflation-protected asset or zero-interest cash (`Sec. 5, Table 8`). Crucially, that two-asset exercise already reveals the pivot that drives their later papers: optimal 30-year equity is only **`43%`** when an inflation-protected asset exists, but leaps to **`99%`** against inflation-eroded nominal cash—foreshadowing their later work on [The Safe Withdrawal Rate](../anarkulova-2025-safe-withdrawal-rate/) (SSRN 4227132) and globally diversified all-equity lifecycle investing ([Beyond the Status Quo](../anarkulova-2025-beyond-status-quo/)).

> [!IMPORTANT] How This Paper Launches the Cederburg Trilogy
> This is **Part 1** of the Anarkulova–Cederburg–O'Doherty empirical program. It builds the 39-country ex-ante developed-market dataset and 120-month stationary block bootstrap used throughout the series. Here, **single-country domestic equities** look scary (`12.1%` 30-year real loss risk). In Part 2 ([The Safe Withdrawal Rate](../anarkulova-2025-safe-withdrawal-rate/), SSRN 4227132), adding domestic bonds/bills and SSA couple mortality turns that tail risk into a `17.4%` ruin rate for the 4% rule and a `2.26%` safe withdrawal rate (at 5% ruin). In Part 3 ([Beyond the Status Quo](../anarkulova-2025-beyond-status-quo/), SSRN 4590406), adding **international equity diversification** tames the single-country tail documented here while exposing domestic nominal bonds' own inflation-erosion tail.

## Claims vs. Evidence

| Claim | Basis in Paper | Strength & Caveats |
| --- | --- | --- |
| Domestic equities carry substantial 30-year real loss risk (`12.1%`), contradicting U.S.-based "stocks are safe" advice | 1,000,000 stationary block-bootstrap draws (`b = 120` mo) across 39 developed countries (`1841–2019`): 1st/5th/10th/50th pct 30-yr real wealth on `$1` = `$0.14 / $0.47 / $0.85 / $4.16`; real USD loss prob. = `14.0%` `(Sec. 4.1, Table 4, Fig. 1)` | **Strong for single-country domestic investing** — Robust across block lengths `1`–`240` (`11.1%`–`15.3%`, `Table IA5`), post-1960 (`8.9%`), large-population (`14.7%`), and high M/GDP (`10.2%`) screens `(Table 7)`. **Key caveat:** Does *not* test internationally diversified equities, which modern investors can hold cheaply. |
| "Easy data" bias (requiring uninterrupted monthly data) masks left-tail risk far more than survivorship alone | Dropping non-OECD survivors (`Survival` sample, `95.0%` coverage) barely moves 30-yr loss risk (`12.1%` → `11.1%`), whereas dropping market closures & pre-closure history (`Continuous` sample, `71.3%` coverage) halves it to `5.2%` and raises mean wealth `$7.38` → `$9.78` `(Sec. 4.2.2, Tables 5–6, Fig. 4)` | **Strong** — Clean empirical decomposition separating survival conditioning (Brown et al. 1995) from easy-data conditioning (Dimson et al. 2002). Directly validates why carefully encoding 35 wartime/crisis/revolution exchange closures `(Table 2)` matters. |
| Long-horizon equity log returns remain markedly non-normal even at 30 years (unlike U.S. data) | At 30 years, full-sample cumulative real log returns have skewness `-0.445` and kurtosis `4.022`, vs. U.S. skewness `-0.025` and kurtosis `3.043` `(Sec. 4.1, Table IA7, Figs. IA3–IA4)` | **Strong** — Directly refutes Fama & French's (2018a) U.S.-based approximate-lognormality claim for general developed markets and explains why mean-variance approximations understate long-run crash risk. |
| Relying on U.S. data causes investors to over-allocate to domestic stocks by an economically large margin | Under CARA utility ($a = 3$) vs. an inflation-protected `0%`-real asset, 30-yr optimal stock weight is `43%` (developed sample) vs. `75%` (U.S. sample); willingness to pay to avoid U.S. weights is `0.45%/yr` (`0.10%`–`1.02%/yr` across horizons/risk-free assets) `(Sec. 5, Table 8)` | **Moderate (highly sensitive to the alternative asset)** — Depends critically on having a *zero-inflation-risk* asset (`43%` equity). Against nominal cash, optimal developed-country equity jumps to **`99%`** (`Table 8`), and under monthly annuity savings it rises to `62%` / `104%` (`Table IA12`). |
| Japan's 1990–2019 `-21%` 30-year real return is not a freak outlier | `-21%` real 30-yr return sits at the **9th percentile** of the developed-country bootstrap distribution, vs. `0.5%` probability under the U.S. distribution `(Sec. 1, pp. 2–4)` | **Strong** — Powerful intuitive anchor illustrating how a single country's market-cap leader (`#1` in the world in 1989) can experience a multi-decade real drawdown. |

## Core Idea & Key Mechanics

### 1. Eliminating survivor bias and easy-data bias in sample construction

Most long-horizon studies use U.S. CRSP data (e.g., Fama & French 2018a use `642` months = `1.7%` of the developed-country era) or continuous post-WWII series. Anarkulova et al. build an **ex-ante** developed-market panel from Global Financial Data (GFD) covering **40 developed periods across 39 countries** (`1841–2019`, `31,994` months, `87.0%` of the `36,786` developed-country months; `Sec. 2.2–2.3, Table 1, Fig. 2`):
- **Real-time development criteria:** Pre-1948, a country enters when its **agricultural labor share drops below `50%`** (U.K. `1841`, U.S. `1890`, Argentina `1895`, Chile `1920`, Czechoslovakia `1921`, Japan `1930`) and it has an active stock exchange. Post-1948, countries enter via **OEEC / OECD admission**.
- **Failed / interrupted developed markets included:** Argentina exits in `1966` (military coup); Chile Period I exits in `1970` (Allende nationalizations, re-entering `2010`); **Czechoslovakia** suffers permanent exchange discontinuation in `1946` after nationalization and the `1948` communist coup, encoded as a 39-month **`-90.0%` nominal (`-93.9%` real)** terminal return (`Sec. 2.3, Table 2 Panel C`).
- **35 multi-month exchange closures (`Table 2`):** Rather than using illiquid black-market quotes (e.g., 1914 New Street during the NYSE closure) or dropping wartime/crisis gaps, each closure is preserved as a single multi-month buy-and-hold observation (`31,465` total observations across `31,994` months; e.g., Germany `1943–1948`: 67 months, `-91.1%` real; Japan `1945–1949`: 45 months, `-87.2%` real; Portugal `1974–1977`: 35 months, `-89.2%` real).
- **1917–1923 German hyperinflation:** Uses GFD's **gold-mark** total-return series (both nominal and real) to avoid meaningless `1.2 × 10^{12}%` paper-mark returns (`Sec. 2.3, IA 1.3.2`).

```mermaid
flowchart LR
  GFD["39 Developed Countries (1841-2019): 31,994 Months / 31,465 Obs"] --> Boot["Stationary Block Bootstrap (Geometric Mean Block b = 120 Mo)"]
  Boot --> Paths["1,000,000 Simulated 30-Year Return Paths"]
  Paths --> Dist["Real Payoff Distribution: 12.1% Loss Prob (vs 1.2% US)"]
  Paths --> Alloc["CARA Utility (a = 3): 43% Eq vs Real Risk-Free; 99% Eq vs Cash"]
```

### 2. Stationary block bootstrap and payoff equations

To capture **short-run positive autocorrelation and volatility clustering** alongside **long-run mean reversion** without imposing a parametric VAR (`Sec. 3`), each simulation $m = 1, \dots, 1{,}000{,}000$ draws consecutive return blocks of geometric random length (mean `b = 120` months) with replacement across the pooled panel (`Politis & Romano 1994`). If a block reaches the end of country $i$'s sample, it wraps to the start of a *randomly selected* country $j$ (preventing artificial cross-country serial dependence while keeping every month equally weighted).

For an $H$-month horizon, letting $H^*$ be the smallest index whose spanned months $\sum_{s=1}^{H^*} N_s^{(m)} \ge H$ (so an investor whose horizon ends mid-closure must hold until the exchange reopens), cumulative real wealth and log return on a `$1.00` investment are `(Eqs. 7–8)`:

$$
W_H^{(m)} = \prod_{s=1}^{H^*} R_s^{(m)}, \qquad C_H^{(m)} = \sum_{s=1}^{H^*} \log\bigl(R_s^{(m)}\bigr)
$$

where gross local-currency real returns are $R_{i,t}^{\text{Real}} = R_{i,t}^{\text{Nominal}} / \Pi_{i,t}$ `(Eq. 5)` and global USD real returns adjust for exchange-rate appreciation $E_t^{\text{USD},i} / E_{t-1}^{\text{USD},i}$ and U.S. inflation $\Pi_{us,t}$ `(Eq. 6)`.

### 3. Two-asset portfolio choice: why the risk-free benchmark flips the equity weight

In `Sec. 5`, a domestic investor with **exponential (CARA) utility** ($a = 3$, chosen over CRRA for numerical stability near zero wealth; `Footnote 12`) allocates fixed monthly-rebalanced weight $w$ to domestic stocks and $1 - w$ to a risk-free alternative `(Eq. 9)`:

$$
\max_{w} \; \mathbb{E}\!\left[\frac{1 - e^{-a W_H(w)}}{a}\right]
$$

- **With an inflation-protected real risk-free asset (`0%` real return, `$1.00` guaranteed):** 30-year optimal stock weight drops from `75%` (U.S. sample) to **`43%`** (developed sample), and the investor would pay up to `0.45%/yr` to avoid the U.S.-calibrated weight `(Table 8)`.
- **With nominal cash (real return $1/\Pi_s^{(m)}$, expected 30-year real payoff `$0.35`):** Optimal developed-country stock weight jumps from `43%` to **`99%`** (`82%` due to cash's expected real erosion and the remaining `17` percentage points due to inflation volatility and stocks' partial inflation hedge, `p. 27`).

## How It Fits the Field

- **Evolution across Cederburg's research trilogy (`3594660` → `4227132` → `4590406`):**
  - *Here (`3594660`, JFE 2022):* Establishes the 39-country dataset and block bootstrap, showing that **domestic-only stocks** have a `12.1%` 30-year real loss rate—and exposing the tension in `Table 8` between a true real-safe asset (`43%` equity) and inflation-exposed nominal cash (`99%` equity).
  - *Next ([The Safe Withdrawal Rate](../anarkulova-2025-safe-withdrawal-rate/), JPEF 2025, SSRN 4227132, with Richard Sias):* Extends the same multi-country block bootstrap to include matched domestic bonds/bills and SSA couple mortality tables, demonstrating that the traditional U.S. 4% rule suffers `17.4%` ruin risk in domestic `60/40` and pushing the 5%-ruin safe withdrawal rate down to `2.26%` (`1.85%` for 100% domestic stocks).
  - *Culmination ([Beyond the Status Quo](../anarkulova-2025-beyond-status-quo/), SSRN 4590406, 2025):* Resolves the dilemma posed by Paper 1! Adding **international equity diversification** (`33%` domestic / `67%` international) sharply compresses the single-country equity tail documented here, while actual historical **nominal domestic bonds** suffer inflation-erosion mechanics akin to the cash benchmark in `Table 8`—turning Paper 1's cautious `43%` equity result into a `100%` global-equity recommendation!
- **Contrast with Brown, Cederburg, & O'Doherty ([Tax Uncertainty and Retirement Savings Diversification](../brown-2017-tax-uncertainty-retirement/), JFE 2017):** Their earlier tax-location paper still used **U.S.-only CRSP monthly IID resampling** (where 30-year stock returns had a 1st percentile of `-5%`!). This 2022 paper marks Cederburg's decisive break from U.S.-centric IID calibration.
- **Versus Siegel (2014), Fama & French (2018a), and Pástor & Stambaugh (2012):** Siegel and Fama & French rely on U.S. history (and for Fama & French 2018a, post-1963 U.S. IID bootstrap), finding negligible 30-year loss risk and near-lognormal payoffs. Pástor & Stambaugh (2012) and Avramov, Cederburg, & Lučivjanská (2018) argue via *Bayesian parameter uncertainty* that stocks can be riskier over long horizons; Anarkulova et al. arrive at a complementary, **model-free empirical** warning using cross-country historical tails.
- **When to use / trust this paper:** Essential benchmark whenever someone quotes U.S. 30-year rolling returns ("stocks have never lost money over 30 years") to argue equities are safe, or whenever calibrating **single-country** long-horizon equity risk and fund-fee drag (`0.67%` active fees push 30-year loss probability from `12.1%` to `15.2%`, `p. 19`).
- **When to be skeptical / know its boundary:** Do *not* confuse the `12.1%` loss probability of a **single domestic stock market** with the risk of a **globally diversified equity index** (which pools across countries rather than drawing one country's worst-case political/war trajectory). Likewise, `Table 8`'s `43%` equity weight assumes a zero-real-yield inflation-proof asset (closer to a `0%`-yield TIPS ladder than nominal bonds).

## Digging Deeper

<details>
<summary>Notation &amp; Symbol Glossary</summary>

| Symbol | Meaning | Base Value / Notes |
| --- | --- | --- |
| $R_{i,t}^{\text{Nominal}}, R_{i,t}^{\text{Real}}$ | Gross nominal and local-currency real stock return for country $i$, obs. $t$ | Includes dividends (`Eqs. 1–5`); pooled real mean `0.55%/mo` arith., `0.37%/mo` geom. |
| $R_{i,t}^{\text{Real USD}}$ | Gross real return in USD (converting FX $E_t^{\text{USD},i}$ and deflating by U.S. CPI $\Pi_{us,t}$) | Pooled mean `0.61%/mo` arith., `0.37%/mo` geom., SD `6.65%` `(Eq. 6, Table 3C)` |
| $\Pi_{i,t}$ | Gross realized CPI inflation for country $i$ in period $t$ | `Eq. (4)`; multi-month cumulative inflation for market closures |
| $b$ | Mean block length of geometric distribution in stationary block bootstrap | `b = 120` months (10 years); tested `1` (IID) to `240` months `(Sec. 3, IA 2)` |
| $N_s^{(m)}$ | Number of calendar months spanned by bootstrap return observation $R_s^{(m)}$ | `1` for normal months; up to `113` (Austria WWII closure, `Table 2`) |
| $W_H^{(m)}, C_H^{(m)}$ | Cumulative real payoff on `$1.00` and cumulative log return at horizon $H$ | `Eqs. (7–8)`; $H \in \{1\text{m}, 1\text{y}, 5\text{y}, 10\text{y}, 20\text{y}, 30\text{y}\}$ |
| $a$ | Exponential (CARA) absolute risk aversion coefficient in portfolio choice | $a = 3$ on initial wealth `$1.00` `(Eq. 9, Sec. 5)` |
| $w_d, w_{us}$ | Optimal monthly-rebalanced stock weights under developed-country vs. U.S. sample | 30-yr vs. real risk-free: `0.43` vs. `0.75`; vs. cash: `0.99` vs. `1.21` `(Table 8)` |
| $f$ | Maximum annualized fee developed-country investor would pay to keep $w_d$ over $w_{us}$ | `0.45%/yr` (30-yr real risk-free) and `1.02%/yr` (30-yr cash) `(Table 8, IA 4.1)` |

</details>

<details>
<summary>Assumptions, Edge Cases &amp; Failure Modes</summary>

- **Single-country framing vs. global portfolios:** Every simulated 30-year path represents an investor betting 100% on a *single* developed country's domestic market (`Sec. 2, p. 5`). Because country disasters (WWII occupation, Portugal's 1974 revolution, Japan's 1989 bubble, Czechoslovakia's 1946 nationalization) are not perfectly synchronized across all 39 countries, a globally diversified portfolio has materially lower 30-year loss risk—precisely what the authors later quantify in `SSRN 4590406`.
- **Equal country-month weighting & cross-country block wrapping:** The bootstrap picks any of the `31,465` observations with equal probability, giving small or troubled historical developed periods (e.g., Argentina `1947–1966`, Chile Period I, Greece `1977–2019`, Turkey `1986–2019`) equal per-month weight alongside the U.S. and U.K. Furthermore, wrapping blocks across random countries (`Sec. 3`, Step 2b) splices disparate economic eras together (though footnote 9 frames this purely as a statistical estimator of the representative developed-market population distribution).
- **Mean reversion is much weaker outside the U.S. (`IA 2.1, Fig. IA1`):** Increasing block length from `1` month (IID) to `240` months slashes 30-year log-return SD in U.S. data from `0.94` to `0.71`, but barely budges it in the 39-country sample (`1.21` → `1.12`). Thus, relying on U.S.-style mean reversion to justify long-horizon safety does not generalize across developed markets.
- **Data gaps and imputations (`Sec. 2.3, IA 1.3–1.6`):** Missing early periods occur in 14 of 40 developed periods (mostly smaller economies; `87.0%` overall coverage), dividend yields are imputed during 3 gaps (Austria `1939–1969` at `3.6%`, Chile `1967–1970` at `7.0%`, Czechoslovakia `1938–1943` at `2.0%`), and Czechoslovakia's permanent closure is set to `-90%` nominal (`-93.9%` real). External validation against Jordà et al. (2019) across 16 overlapping countries (`Table IA4`) confirms `0.91` real-return correlation and matching left tails (`-95.18%` vs. `-94.07%` min).
- **Zero-yield real risk-free asset & CARA utility (`Sec. 5`):** Using CARA utility (`a = 3`) over terminal wealth (for numerical stability near zero wealth, `Footnote 12`) and a `0%` real-return risk-free asset makes `Table 8` a stylized illustration rather than a realistic multi-asset lifecycle plan.

</details>

<details>
<summary>Key Quantitative Results (Tables 4, 6, 7, 8, IA5, IA7, IA12)</summary>

#### Real Payoff Distribution on `$1.00` Buy-and-Hold — Full 39-Country Sample (`Table 4 Panel A`)

| Horizon | Mean | SD | 1st Pct | 5th Pct | 10th Pct | Median | 95th Pct | 99th Pct | Real Loss Prob. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **1 month** | `$1.01` | `$0.06` | `$0.85` | `$0.92` | `$0.95` | `$1.01` | `$1.09` | `$1.16` | `43.2%` |
| **1 year** | `$1.08` | `$0.28` | `$0.52` | `$0.72` | `$0.80` | `$1.06` | `$1.49` | `$1.90` | `36.8%` |
| **5 years** | `$1.45` | `$0.93` | `$0.19` | `$0.54` | `$0.69` | `$1.29` | `$2.86` | `$4.41` | `28.3%` |
| **10 years** | `$2.02` | `$1.76` | `$0.13` | `$0.47` | `$0.69` | `$1.64` | `$4.63` | `$8.75` | `21.5%` |
| **20 years** | `$3.88` | `$5.40` | `$0.14` | `$0.43` | `$0.73` | `$2.63` | `$10.89` | `$22.97` | `15.5%` |
| **30 years** | `$7.38` | `$13.76` | `$0.14` | `$0.47` | `$0.85` | `$4.16` | `$23.30` | `$53.45` | **`12.1%`** |

*(Global USD real payoff at 30 years: Mean `$8.66`, Median `$4.21`, 5th pct `$0.34`, 95th pct `$28.51`, Loss Prob. **`14.0%`**, `Table 4 Panel B`.)*

#### 30-Year Real Payoffs Across Biased & Screened Samples (`Tables 5, 6, 7`)

| Sample | Coverage | Mean | 1st Pct | 5th Pct | Median | 30-Yr Real Loss Prob. |
| --- | --- | --- | --- | --- | --- | --- |
| **Full developed (base)** | `100.0%` (`31,994` mo) | `$7.38` | `$0.14` | `$0.47` | `$4.16` | `12.1%` |
| **U.S. only (`1890–2019`)** | `4.9%` | `$8.91` | `$0.96` | `$1.69` | `$6.46` | **`1.2%`** |
| **U.K. only (`1841–2019`)** | `6.7%` | `$5.28` | `$0.69` | `$1.24` | `$4.21` | `3.0%` |
| **Survival (2019 OECD)** | `95.0%` | `$7.68` | `$0.17` | `$0.53` | `$4.33` | `11.1%` |
| **Continuous (OECD + no closures)** | `71.3%` | `$9.78` | `$0.40` | `$0.97` | `$5.60` | **`5.2%`** |
| **Post-1960** | `59.3%` | `$8.73` | `$0.23` | `$0.66` | `$4.66` | `8.9%` |
| **Post-2000** | `24.9%` | `$4.33` | `$0.14` | `$0.39` | `$2.53` | `18.0%` |
| **Population ≥ 0.5% world** | `40.0%` | `$6.74` | `$0.09` | `$0.33` | `$3.95` | `14.7%` |
| **Market Cap / GDP ≥ 1.0** | `40.5%` | `$5.69` | `$0.24` | `$0.62` | `$3.87` | `10.2%` |

#### Mutual Fund Fee Drag at 30 Years (`Sec. 4.1, p. 19`) & Two-Asset Optimal Weights (`Table 8`)

- **Fee impact on 30-year real payoff:** `0.00%` fee → `$7.38` mean, `12.1%` loss prob.; `0.04%` (VTSAX) → `$7.29`, `12.3%`; `0.67%` (asset-weighted active) → `$6.04`, `15.2%`; `1.11%` (equal-weighted active) → `$5.30`, `17.5%`.
- **30-year lump-sum optimal equity (`Table 8`):** vs. inflation-protected risk-free asset: `43%` (developed) vs. `75%` (U.S.), fee `0.45%/yr`; vs. nominal cash: `99%` (developed) vs. `121%` (U.S.), fee `1.02%/yr`.
- **30-year monthly-annuity optimal equity (`Table IA12`):** vs. inflation-protected asset: `62%` (developed) vs. `103%` (U.S.), fee `0.79%/yr`; vs. cash: `104%` vs. `141%`, fee `0.91%/yr`.

</details>

<details>
<summary>Open Questions &amp; Broader Context</summary>

- **Why Paper 1's takeaway looks opposite to Paper 3's—and why both are internally consistent:** Readers are often surprised that the same authors who warned *"stocks aren't safe for the long run"* in 2022 later argued for *"100% stocks for life"* in 2025 ([Beyond the Status Quo](../anarkulova-2025-beyond-status-quo/)). The reconciliation sits right inside `Table 8` of this paper: **single-country stocks vs. an inflation-protected real asset** yields `43%` stocks, whereas **globally diversified stocks vs. nominal domestic bonds** eliminates both the single-country equity tail and the inflation-protected benchmark, pushing equity to `100%`.
- **What happens with real TIPS yields > 0%?** In `Table 8`, even a `0%` real-yield inflation-protected asset pulled optimal equity down to `43%`. How much allocation would positive-real-yield TIPS (`1.5%`–`2.5%` real) command alongside *globally diversified* equities in the full lifecycle model remains an open empirical test.
- **Cross-country correlation during global wars/crises:** Pooling single-country histories shows how often *a* developed country gets hit; evaluating how well global diversification holds up during synchronized global shocks (WWI, WWII, 2008) is picked up in the authors' follow-up papers.

</details>
