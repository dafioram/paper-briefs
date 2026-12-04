## Verdict

Anarkulova, Cederburg, O'Doherty, and Sias (*Journal of Pension Economics and Finance*, 2025, Vol. 24(3), pp. 464–500; July 2023 working paper reviewed here, SSRN 4227132) reevaluate Bengen's (1994) **4% retirement withdrawal rule** by pairing a **38-developed-country, 1890–2019** four-asset block bootstrap (`29,919` country-months) with U.S. Social Security Administration (SSA) couple mortality tables. Their headline result is sobering: a 65-year-old couple retiring in 2022 with a domestic **60% stock / 40% bond** portfolio following the 4% rule faces a **`17.4%` probability of financial ruin** before the last survivor dies (vs. `3.5%` under post-1925 U.S. data), and holding ruin risk to `5%` slashes the sustainable real payout to just **`2.26%`** (vs. `4.22%` U.S.)—falling further to `2.02%` for 2065 retirees and `1.95%` for 2085 retirees as longevity rises. The paper's strongest contribution is exposing how heavily the 4% rule relies on U.S. survivorship/easy-data bias and fixed 30-year horizons, and showing that **target-date funds (`2.14%` SWR)** fail to rescue withdrawal sustainability. Its biggest blind spot—ironically fixed by the authors themselves in their sequel—is that while **international stocks are in the dataset (`Eq. 1`)**, the authors *never* test an internationally diversified constant-weight portfolio (only domestic-only stock/bond mixes and a bond-heavy TDF), and they evaluate retirement through a rigid fixed-real withdrawal and binary ruin metric that omits TIPS, flexible spending declines, and utility-weighted Social Security floors.

> [!IMPORTANT] The Middle Link in the Cederburg Trilogy (`3594660` → `4227132` → `4590406`)
> This paper is **Part 2**, bridging [Stocks for the Long Run?](../anarkulova-2022-stocks-long-run/) (domestic equity-only loss risk) and [Beyond the Status Quo](../anarkulova-2025-beyond-status-quo/) (full lifecycle utility optimization). Notice the striking twist: **here**, domestic `60/40` (`2.26%` SWR) *beats* `100%` domestic stocks (`1.85%` SWR) because single-country stocks are unhedged; in **Part 3**, adding **67% international stocks** slashes 4%-rule ruin from `17.4%` down to `7.0%` and kicks domestic nominal bonds out of the optimal portfolio entirely.

## Claims vs. Evidence

| Claim | Basis in Paper | Strength & Caveats |
| --- | --- | --- |
| Bengen's 4% rule exposes retired couples to severe financial ruin risk (`17.4%`), not ~`0%`–`3.5%` | 1,000,000 stationary block-bootstrap draws (`b = 120` mo) across 38 developed countries (`1890–2019`) + 2022 SSA couple life tables for domestic `60/40`: `17.4%` ruin at `4%` (`16.0%` live ≥1 yr, `11.1%` ≥5 yrs, `6.1%` ≥10 yrs after ruin), vs. `3.5%` U.S.; Bengen `5%` = `29.8%` ruin; Morningstar `3.3%` = `11.1%` `(Sec. 4.1, Figs. 1 & 3)` | **Strong against U.S.-centric fixed-4% orthodoxy; overstated for globally diversified or flexible retirees** — Clearly proves U.S. post-1925 data severely understates single-country stock/bond ruin risk. However, testing only *domestic-only* 60/40 and *rigid* inflation-adjusted payouts maximizes failure rates. |
| A 5%-ruin safe withdrawal rate for a 2022 couple is just `2.26%` (and `0.80%` for 1% ruin) | Developed-sample SWR for 2022 couple in domestic `60/40`: `0.80%` (`1%` ruin), `2.26%` (`5%` ruin), `3.15%` (`10%` ruin), vs. U.S. `3.39% / 4.22% / 4.77%`; nearly doubles savings needed (`$1.94M` vs. `$1.04M`) to replace `$76,631` median pre-retirement income alongside `$2,734/mo` Social Security `(Sec. 4.1, Table IV Panel A)` | **Moderate-to-Strong (benchmark-sensitive)** — Exact within the domestic `60/40` + constant-real-withdrawal framework, but omits international equity diversification, TIPS ladders, and empirical real spending declines in late retirement (~`16%`, `Footnote 15`). |
| Shifting away from `60/40` along the stock-bond spectrum—or using a target-date fund—does not improve safe withdrawal rates | Across domestic allocations (`0/100` to `100/0`), `60/40` peaks at `2.26%` (`80/20` = `2.21%`, `100/0` = `1.85%`, `0/100` = `1.02%`); representative TDF (gliding to `17%` stocks / `83%` bonds & bills) drops 5%-ruin SWR to `2.14%` and yields uniformly lower median and 90th-pct ending wealth `(Sec. 4.2–4.3, Table IV Panels A–B, Figs. 4–6)` | **Weak on asset-menu breadth; strong critique of overly bond-heavy TDFs** — Because international stocks are excluded from the static `0/100`–`100/0` grid (even though they appear in `Eq. 1` and the TDF!), the conclusion that no static mix beats `60/40` only applies to *domestic-only* portfolios. |
| Rising longevity materially compresses safe withdrawal rates for younger cohorts | Median couple lifespan rises `15%` from `25.2` yrs (2022) to `28.0` yrs (2065) and `28.9` yrs (2085) `(Table III)`; 5%-ruin SWR falls from `2.26%` → `2.02%` (2065) → `1.95%` (2085), matching current EU life expectancy (`80.4` vs. U.S. `76.3` yrs) `(Sec. 4.4, Table IV Panel C, p. 5)` | **Strong** — Clean actuarial demonstration that fixed 30-year rules understate longevity exposure for couples (95th pct last-survivor horizon is `35.5` yrs in 2022 and `40.3` yrs in 2085). |
| Variable spending rules (guardrails or constant-percentage) also perform far worse internationally than in U.S. data | Guyton–Klinger guardrails (`4%` initial) drop ruin to `6.8%` vs. `0.2%` U.S. (`Fig. A.3`) with deeper spending cuts (`Fig. A.5`); constant `4%` of current wealth has `0%` ruin but a `49%` chance average real payout falls below `4%` initial vs. `29%` U.S. `(Sec. 4.5, Appendix A.2, Figs. A.3–A.7)` | **Strong** — Fairly shows flexible spending *does* dramatically reduce ruin (`17.4%` → `6.8%` with guardrails), while confirming that international left-tail returns still impose real lifestyle cuts compared with U.S. backtests. |

## Core Idea & Key Mechanics

### 1. Expanding the dataset from domestic stocks to four matched asset classes

Building on the ex-ante development classification of [Stocks for the Long Run?](../anarkulova-2022-stocks-long-run/) (agricultural labor share `< 50%` pre-1948, OEEC/OECD post-1948, preserving Argentina `1947–1966`, Chile Period I `1927–1970`, Czechoslovakia `1926–1945`, and 35 multi-month exchange closures), the authors assemble matched local-currency monthly real returns across **38 developed countries** (`39` periods; Estonia excluded for lacking 10-year sovereign bonds) from **1890 to 2019** (`29,919` country-months, `91%` coverage of `33,007` eligible months; `Sec. 2, Tables I–II`):

- **Domestic stocks:** `0.37%/mo` geometric mean, `5.59%` monthly SD.
- **International stocks** (market-cap-weighted non-domestic developed stocks, unhedged currency): `0.43%/mo` geometric mean, `6.74%` monthly SD.
- **10-year domestic government bonds** (incorporating sovereign defaults/haircuts like Greece 2012 and hyperinflationary wipeouts): `0.10%/mo` geometric mean, `10.81%` monthly SD.
- **3-month domestic government bills:** `0.00%/mo` geometric mean, `1.17%` monthly SD.

```mermaid
flowchart LR
  Data["38 Developed Countries (1890-2019): 29,919 Matched 4-Asset Months"] --> Boot["Stationary Block Bootstrap (Mean Block b = 120 Mo)"]
  SSA["SSA Period Life Tables (2022, 2065, 2085 Couples & Singles)"] --> Sim["1,000,000 Joint Investment-Longevity Simulations"]
  Boot --> Sim
  Sim --> Rules["Constant Real (0-6%), Guardrails, or Constant % Wealth"]
  Rules --> Out["60/40: 17.4% Ruin at 4% Rule; 2.26% SWR at 5% Ruin"]
```

### 2. Joint longevity-return simulation and wealth dynamics

For each simulation $m = 1, \dots, 1{,}000{,}000$ (`Sec. 3, Eqs. 1–2`):
1. **Joint lifespan $T^{(m)}$:** Simulate monthly Bernoulli mortality draws (at `1/12` of annual SSA conditional death probabilities) from age 65 for both a male and female until both die; $T^{(m)} = \max\{T_{\text{male}}^{(m)}, T_{\text{female}}^{(m)}\}$.
2. **Matched 4-asset block bootstrap:** Draw geometric-length blocks (mean `b = 120` months) of matched return vectors $R_{i,t} = [R_{i,t}^{\text{Dom}}, R_{i,t}^{\text{Intl}}, R_{i,t}^{\text{Bonds}}, R_{i,t}^{\text{Bills}}]$ `(Eq. 1)`, wrapping end-of-series blocks to a randomly chosen country $j$ until filling $T^{(m)}$ months.
3. **Portfolio evolution & ruin (`Eq. 2`):** Given starting real wealth $W_0$, withdrawal rate $r$, and monthly real withdrawal $I = W_0 r / 12$ taken at the start of each month, real wealth evolves via:

$$
W_{t+1}^{(m)} = \max\bigl(W_t^{(m)} - I,\; 0\bigr)\, R_{p,t+1}^{(m)}, \qquad R_{p,t+1}^{(m)} = R_{t+1}^{(m)} w_t'
$$

**Financial ruin** occurs whenever $W_{t+1}^{(m)} = 0$ for any month $t + 1 \le T^{(m)}$. In `Appendix A.2`, the authors also test **Guyton–Klinger guardrails** (`Eq. A1`: in years 2–15, cut $I_t$ by `10%` if $I_{t-1} > 1.2 \frac{W_t r}{12}$, or raise $I_t$ by `10%` if $I_{t-1} < 0.8 \frac{W_t r}{12}$) and **constant-proportion withdrawals** (`Eq. A2`: $I_t = \frac{W_t r}{12}$ every month).

## How It Fits the Field

- **The bridge in Cederburg's trilogy (`3594660` → `4227132` → `4590406`):**
  - *From Part 1 ([Stocks for the Long Run?](../anarkulova-2022-stocks-long-run/), JFE 2022):* Inherits the ex-ante developed-market methodology and 120-month stationary block bootstrap, expanding from domestic stocks alone to matched **stocks, international stocks, bonds, and bills** (`1890–2019`).
  - *Here (`4227132`, JPEF 2025):* Applies the dataset to **retirement decumulation** with stochastic SSA lifespans, showing that domestic `60/40` suffers `17.4%` ruin under the 4% rule (`2.26%` SWR at 5% ruin) and that TDFs fare worse (`2.14%` SWR).
  - *To Part 3 ([Beyond the Status Quo](../anarkulova-2025-beyond-status-quo/), SSRN 4590406, 2025):* Fixes three big constraints of this paper: (i) allows **international equity** in static portfolios (`33%` domestic / `67%` international cuts 4%-rule ruin from `17.4%` to **`7.0%`**!), (ii) models full working-life accumulation + retirement consumption **CRRA utility** rather than binary ruin alone, and (iii) explicitly incorporates **Social Security + SSI floors**.
- **Versus Bengen (1994), Trinity Study (Cooley et al. 1998, 2003), and Pfau (2010):** Bengen and Trinity rely on U.S. historical rolling 30-year windows (`<4` independent observations). Pfau (2010) tests rolling 30-year windows across 17 DMS countries and already questioned the 4% rule globally, but used fixed 30-year horizons and ex-post country-specific optimal weights (`Footnote 7`); Anarkulova et al. generalize to 38 countries, stochastic couple lifespans, and ex-ante implementable rules.
- **Versus normative annuitization theory (Yaari 1965; Davidoff, Brown, & Diamond 2005) & TIPS ladders (`Footnote 16`):** The authors motivate the paper via retirees' strong revealed preference against commercial life annuities and TIPS ladders, noting that without annuitization or dramatically higher savings, self-funding a fixed real payout faces severe left-tail risk.
- **Relation to Brown, Cederburg, & O'Doherty ([Tax Uncertainty and Retirement Savings Diversification](../brown-2017-tax-uncertainty-retirement/), JFE 2017):** All returns and withdrawals here are **pre-tax**; pairing this paper's withdrawal risk with Brown et al.'s tax-uncertainty framework highlights that retirees facing both lower real safe withdrawal rates *and* uncertain future tax brackets face compounded after-tax spending risk if concentrated solely in pre-tax Traditional accounts.
- **When to use / trust this paper:** Best empirical wake-up call against blindly applying the U.S. 4% (or 5%) rule to **early retirement (FIRE)** or long-lived couples—and solid evidence that gliding down to `17%` equity in late-retirement TDFs actually *increases* longevity/inflation ruin risk.
- **When to be skeptical / adapt the headline `2.26%` number:** Do **not** assume you literally need a `2.26%` withdrawal rate if you (i) hold a **globally diversified equity portfolio** rather than a single-country `60/40`, (ii) build a **TIPS ladder** or social-security-bridge floor for essential spending, or (iii) are willing to adopt **flexible / guardrail spending** (`6.8%` ruin at `4%` initial payout even in domestic `60/40`) and reflect natural real spending declines in late retirement.

## Digging Deeper

<details>
<summary>Notation &amp; Symbol Glossary</summary>

| Symbol | Meaning | Base Value / Notes |
| --- | --- | --- |
| $R_{i,t}$ | $1 \times 4$ vector of local-currency monthly real returns (Dom. stocks, Intl. stocks, Bonds, Bills) | 38 countries, `1890–2019`, `29,919` country-months (`91%` coverage) `(Eq. 1, Tables I–II)` |
| $b$ | Mean block length of geometric distribution in stationary block bootstrap | `b = 120` months (10 years) `(Sec. 3)` |
| $T^{(m)}$ | Simulated retirement length in months until death of last survivor | 2022 couple: mean `24.7` yr, median `25.2` yr, 95th pct `35.5` yr `(Table III)` |
| $w_t$ | $1 \times 4$ portfolio weight vector in retirement month $t$ | Base: `(0.60, 0, 0.40, 0)`; TDF glides to `17%` equity 30 yrs post-ret. `(Fig. 4)` |
| $R_{p,t+1}^{(m)}$ | Gross monthly real portfolio return $R_{t+1}^{(m)} w_t'$ | Rebalanced monthly; zero fees, zero taxes `(Sec. 3)` |
| $W_0, W_t^{(m)}$ | Starting real retirement wealth and real balance at month $t$ | Ending wealth ratio = $W_{T^{(m)}}^{(m)} / W_0$ `(Fig. 2)` |
| $r, I$ | Annual real withdrawal rate and fixed monthly real payout $I = W_0 r / 12$ | Tested `r` from `0%` to `6%`; `I_t` varies under guardrails/constant-% `(Eqs. 2, A1, A2)` |
| $\Pr(\text{Financial Ruin})$ | Share of 1,000,000 runs where $W_{t+1}^{(m)} = 0$ for some $t + 1 \le T^{(m)}$ | Base `60/40` at `4%` rule: `17.4%` developed vs. `3.5%` U.S. `(Fig. 1)` |

</details>

<details>
<summary>Assumptions, Edge Cases &amp; Failure Modes</summary>

- **Domestic-only static allocations (`Sec. 3, Table IV Panel A`):** Despite assembling international equity returns for all 38 countries (`Table II`, where international stocks earn a higher geometric mean `0.43%/mo` than domestic `0.37%/mo`), the paper *never* evaluates globally diversified constant-weight portfolios—only domestic stock/bond splits (`0/100` to `100/0`) and a bond-heavy TDF. As the authors' own subsequent paper ([Beyond the Status Quo](../anarkulova-2025-beyond-status-quo/)) proves, adding international equity dramatically lowers ruin risk.
- **Nominal single-country sovereign bonds only (`Table II`):** Bonds exclude TIPS and global currency-hedged bonds, exposing `40%` of the base portfolio to extreme single-country inflation/default episodes (e.g., Germany bond monthly SD `46.30%`, mean `-0.12%/mo`; Argentina `-1.66%/mo`; Chile Period I `-0.92%/mo`; Japan `-0.18%/mo`).
- **Rigid constant real spending vs. actual retiree behavior (`Footnote 15`):** Standard fixed-real withdrawals force full inflation-adjusted spending even during catastrophic bear markets and ignore empirical evidence that real household spending declines ~`16%` over retirement (Been et al. 2021). Notably, switching to simple Guyton–Klinger guardrails (`Sec. 4.5, Fig. A.3`) cuts 4%-rule ruin from `17.4%` to `6.8%` even inside the domestic `60/40`.
- **Binary ruin metric ignores Social Security cushion & utility:** Running a portfolio to `$0` is counted identically whether it happens 1 month or 15 years before death (partially addressed in `Fig. 3`), and whether Social Security covers `30%` or `80%` of household spending.
- **SSA period vs. cohort life tables & zero frictions (`Sec. 2.3`):** Uses SSA *period* life tables (though also tests 2065 and 2085 projected tables), assumes married couples are both exactly age 65, ignores advisory/fund fees and income taxes on withdrawals (which would push sustainable *after-tax* rates even lower), and weights all `29,919` country-months equally.
- **Draft vs. published journal note:** This brief summarizes the July 18, 2023 SSRN working paper (`2.26%` base 5%-ruin SWR); the final published 2025 *JPEF* version (`DOI 10.1017/S1474747225000010`) includes minor updated sample/calibration refinements (e.g., ~`2.31%` in later revisions) with identical core conclusions.

</details>

<details>
<summary>Key Quantitative Results (Tables III, IV, A.I, A.II &amp; Figs. 1–6, A.3–A.7)</summary>

#### Safe Real Withdrawal Rates (%) — 2022 Retired Couple, 1,000,000 Draws (`Table IV`)

| Strategy / Cohort | 1% Ruin (Dev. / U.S.) | 5% Ruin (Dev. / U.S.) | 10% Ruin (Dev. / U.S.) |
| --- | --- | --- | --- |
| **0% stocks / 100% bonds** | `0.14%` / `1.77%` | `1.02%` / `2.84%` | `2.20%` / `3.23%` |
| **20% stocks / 80% bonds** | `0.33%` / `2.90%` | `1.64%` / `3.53%` | `2.69%` / `3.93%` |
| **40% stocks / 60% bonds** | `0.58%` / `3.27%` | `2.06%` / `4.01%` | `3.02%` / `4.48%` |
| **60% stocks / 40% bonds (Base)** | **`0.80%`** / `3.39%` | **`2.26%`** / `4.22%` | **`3.15%`** / `4.77%` |
| **80% stocks / 20% bonds** | `0.87%` / `3.25%` | `2.21%` / `4.20%` | `3.11%` / `4.79%` |
| **100% stocks / 0% bonds (Dom.)** | `0.66%` / `2.87%` | `1.85%` / `3.97%` | `2.82%` / `4.62%` |
| **Target-date fund glidepath** | `0.72%` / `3.05%` | **`2.14%`** / `3.72%` | `3.12%` / `4.15%` |
| **60/40 — 2065 cohort (young adults)** | `0.71%` / `3.19%` | **`2.02%`** / `4.00%` | `2.86%` / `4.51%` |
| **60/40 — 2085 cohort (newborns)** | `0.68%` / `3.13%` | **`1.95%`** / `3.93%` | `2.77%` / `4.43%` |

#### Single Retirees (Age 65, 2022, Base 60/40 — `Tables A.I & A.II`)

- **Single female** (mean life `20.8` yr, median `21.6` yr): `0.96%` (`1%` ruin), **`2.59%`** (`5%` ruin, vs. `4.47%` U.S.), `3.55%` (`10%` ruin). TDF at 5% ruin: `2.54%`.
- **Single male** (mean life `18.2` yr, median `18.8` yr): `1.11%` (`1%` ruin), **`2.90%`** (`5%` ruin, vs. `4.73%` U.S.), `3.93%` (`10%` ruin). TDF at 5% ruin: `2.91%`.

#### Ruin & Spending Outcomes at a 4% Initial Withdrawal Rate (`Sec. 4.1, 4.5, Figs. 1–3, A.3–A.7`)

- **Fixed 4% rule (60/40):** `17.4%` ruin (vs. `3.5%` U.S.); `16.0%` live ≥1 yr, `11.1%` ≥5 yrs, `6.1%` ≥10 yrs after ruin; median ending wealth ratio `0.91×` (vs. `1.62×` U.S.).
- **Guyton–Klinger guardrails (4% initial, 60/40):** `6.8%` ruin (vs. `0.2%` U.S.).
- **Constant 4% of current wealth (60/40):** `0%` ruin, but `49%` chance average real payout falls below `4%` of starting wealth (vs. `29%` U.S.).

</details>

<details>
<summary>Open Questions &amp; Broader Context</summary>

- **Cohort correlation & public-policy risk (`Sec. 5, p. 16`):** Unlike idiosyncratic longevity risk, market return risk is **perfectly correlated within a retiring cohort**. If an entire generation follows the 4% rule into a prolonged real drawdown, mass portfolio depletion simultaneously strains means-tested programs (Medicaid, Section 8) alongside Social Security's solvency challenges.
- **How much does international equity diversification raise the 5%-ruin SWR?** Directly answered in the authors' next paper ([Beyond the Status Quo](../anarkulova-2025-beyond-status-quo/)): moving from domestic `60/40` (`17.4%` ruin at `4%`) to `33%` domestic / `67%` international stocks slashes 4%-rule ruin to `7.0%`, implying a 5%-ruin SWR well above `2.26%` (closer to ~`3.5%+`).
- **Role of partial annuitization & TIPS floors:** Given the steep savings penalty of self-insuring a `5%` ruin probability (`$1.94M` vs. `$1.04M` in `Sec. 4.1`), combining a delayed-Social-Security / TIPS / SPIA floor for essential expenses with a globally diversified equity portfolio for discretionary spending remains a compelling synthesis between finance theory and practice.

</details>
