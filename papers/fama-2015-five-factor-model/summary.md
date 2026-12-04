## Verdict

Fama and French (2015) augment their classic three-factor model (Market, Size, Value) with two factors—operating profitability ($\mathrm{RMW}$) and asset-growth investment ($\mathrm{CMA}$)—and show that the five-factor model meaningfully reduces pricing errors over the three-factor model across U.S. equity portfolios from July 1963 to December 2013 (606 months). The paper is unusually candid about its own limits, and two caveats deserve equal billing with the headline result: **every model is still formally rejected by the GRS test**, and the paper tests exclusively on "home-field" portfolios sorted on the same four characteristics used to build the factors, leaving momentum and other non-targeted anomalies untouched. Its most striking empirical finding—that the value factor ($\mathrm{HML}$) becomes redundant once $\mathrm{RMW}$ and $\mathrm{CMA}$ are included—holds cleanly inside this 50-year U.S. sample, though subsequent international and pre-1963 studies show it is sample- and definition-sensitive rather than a universal law.

> [!WARNING] Key Caveat
> The theoretical bridge from the dividend discount model `(Eq. 3)` to five linear factor betas `(Eq. 5)` is an **accounting tautology**, not a structural risk theory—it does not distinguish rational risk premiums from mispricing, and the model still breaks down on small stocks that invest aggressively despite low profitability (alphas of $-0.29\%$ to $-0.47\%$ per month).

## Claims vs. Evidence

| Claim | Basis in Paper | Strength & Caveats |
| --- | --- | --- |
| The 5-factor model captures average returns better than the FF 3-factor model | Lower GRS stats, lower $A\lvert a_i\rvert$, and $71\%$–$94\%$ variance explained across 6 portfolio sets `(Sec. 6, Table 5)` | **Moderate–Strong (narrow testbed)** — Clear improvement on profitability/investment sorts ($6.9$–$8.2\text{ bps/mo}$ alpha drop on Size–OP–Inv), but less than $1\text{ bp/mo}$ improvement on 25 Size–B/M. All tests use home-field sorts on the same 4 variables; raw unexplained return dispersion $A\lvert a_i\rvert/A\lvert\bar{r}_i\rvert$ is still $42\%$–$54\%$, and GRS rejects every model ($p < 0.04$, mostly $< 0.001$). |
| Value ($\mathrm{HML}$) is redundant for describing average returns once $\mathrm{RMW}$ and $\mathrm{CMA}$ are added | Factor spanning regressions show $\mathrm{HML}$ alpha of $-0.04\%$ ($t = -0.47$) in $2\times 3$ sorts `(Sec. 7, Table 6)` | **Strong in-sample, fragile out-of-sample** — Cleanly proven for U.S. 1963–2013 using lagged annual $B/M$ (where $\mathrm{HML}$ loads $1.04$ on $\mathrm{CMA}$ and $0.23$ on $\mathrm{RMW}$). External work (including Fama & French's own 2017 international follow-up and Asness & Frazzini's timely-price `HML-Devil`) shows value is *not* redundant outside this window or with updated market prices. |
| Model performance is insensitive to factor construction ($2\times 3$, $2\times 2$, vs. $2\times 2\times 2\times 2$) | Side-by-side GRS, $A\|a_i\|$, and variance ratios across all three factor sets `(Sec. 4–6, Tables 4–5)` | **Strong** — Pricing errors barely move across sorting schemes, even though $2\times 2\times 2\times 2$ joint controls cut the $\mathrm{CMA}$ mean in half ($0.33\% \to 0.14\%$) and artificially inflate $\mathrm{Corr}(\mathrm{HML}, \mathrm{RMW})$ from $0.08$ to $0.63$. |
| The main failure is small stocks that invest heavily despite low profitability | Extreme negative 5-factor alphas in microcap growth ($-0.29\%, t=-3.31$), high-Inv ($-0.35\%, t=-5.30$), and small low-OP/high-Inv ($-0.47\%, t=-5.89$) `(Sec. 8, Tables 7, 10, 11)` | **Strong** — Replicates consistently across 4 of 6 portfolio sets and suffices via Bonferroni bounds to reject the entire model. Notably, **big stocks** in the exact same low-OP/high-Inv corner have *positive* alphas ($+0.12\%$ to $+0.37\%$), undermining simplistic behavioral stories. |
| Dividend discount valuation justifies adding profitability and investment (rather than other anomalies) | Clean-surplus identity dividing Miller–Modigliani value by $B_t$ `(Sec. 1, Eqs. 1–3)` | **Weak as a causal/structural proof** — Eq. (3) is a tautology linking *expected future* earnings and *expected future* book-equity growth to a constant IRR, whereas the empirical model uses *lagged* 1-year operating profit, *total asset* growth (not book-equity growth), and monthly linear factor covariances. It motivates the variable choice, not the ICAPM risk-factor interpretation. |

## Core Idea & Key Mechanics

### 1. From valuation identity to five factors

Starting from the dividend discount model `(Eq. 1)` and substituting clean-surplus accounting ($d_{t+\tau} = Y_{t+\tau} - dB_{t+\tau}$, Miller & Modigliani 1961, `Eq. 2`), Fama and French divide by current book equity $B_t$ to obtain `(Eq. 3)`:

$$
\frac{M_t}{B_t} = \frac{\sum_{\tau=1}^{\infty} \mathrm{E}(Y_{t+\tau} - dB_{t+\tau}) / (1 + r)^\tau}{B_t}
$$

Holding the other terms fixed, `Eq. (3)` implies three comparative statics for long-run expected return $r$:
1. Lower $M_t/B_t$ (higher book-to-market $B_t/M_t$) $\implies$ higher expected return.
2. Higher expected future earnings $Y_{t+\tau}/B_t$ (profitability) $\implies$ higher expected return.
3. Higher expected book-equity growth $dB_{t+\tau}/B_t$ (investment) $\implies$ lower expected return.

In words: **$B/M$ alone is a noisy proxy for expected return** because market value $M_t$ also reflects expectations of future profitability and investment. Adding explicit profitability and investment factors cleans up that signal.

```mermaid
flowchart LR
  DDM["Clean-Surplus Valuation (Eq. 3)"] --> Sorts["Annual June NYSE Sorts: Size, B/M, OP, Inv"]
  Sorts --> Factors["Long-Short Factors: SMB, HML, RMW, CMA (Table 3)"]
  Factors --> Reg["5-Factor Regression (Eq. 5 / Eq. 6)"]
  Reg --> GRS["GRS & Cross-Sectional Tests on 25 & 32 Portfolios"]
```

### 2. The regression model and the orthogonalized $\mathrm{HMLO}$ trick

To test whether exposures to market, size, value, profitability, and investment explain average excess returns, Fama and French estimate `(Eq. 5)`:

$$
R_{it} - R_{Ft} = a_i + b_i(R_{Mt} - R_{Ft}) + s_i\,\mathrm{SMB}_t + h_i\,\mathrm{HML}_t + r_i\,\mathrm{RMW}_t + c_i\,\mathrm{CMA}_t + e_{it}
$$

If the five factors fully price all assets, the true intercept $\alpha_i = 0$ for every portfolio $i$.

Because spanning regressions `(Table 6)` show $\mathrm{HML}$ has near-zero alpha once regressed on the other four factors, the authors introduce **orthogonalized HML** ($\mathrm{HMLO}_t$, suggested by referee Kent Daniel) in `(Sec. 8, Eq. 6)`:

$$
R_{it} - R_{Ft} = a_i + b_i(R_{Mt} - R_{Ft}) + s_i\,\mathrm{SMB}_t + h_i\,\mathrm{HMLO}_t + r_i\,\mathrm{RMW}_t + c_i\,\mathrm{CMA}_t + e_{it}
$$

where $\mathrm{HMLO}_t$ is the intercept plus residual from regressing $\mathrm{HML}_t$ on $R_{Mt}-R_{Ft}$, $\mathrm{SMB}_t$, $\mathrm{RMW}_t$, and $\mathrm{CMA}_t$. This reparameterization leaves $a_i$, $e_{it}$, and the value loading $h_i$ completely unchanged, while making $b_i, s_i, r_i, c_i$ equal to their **four-factor** slopes (reflecting the fact that $\mathrm{RMW}$ and $\mathrm{CMA}$ absorb the average value premium).

### 3. Factor construction

Factors are formed each June using **NYSE-only breakpoints** (applied to NYSE, AMEX, and NASDAQ stocks) and value-weighted returns `(Sec. 4, Table 3)`. Fama and French compare three schemes:
- **$2 \times 3$ (their final recommendation):** Independent sorts on Size (NYSE median) and each of $B/M$, $OP$, and $Inv$ (30th/70th NYSE percentiles). Drops the middle 40% of stocks in the factor legs, producing higher factor spreads; $\mathrm{SMB}$ averages $\mathrm{SMB}_{B/M}$, $\mathrm{SMB}_{OP}$, and $\mathrm{SMB}_{Inv}$.
- **$2 \times 2$:** Same structure using NYSE medians for all variables (better diversified, lower volatility, nearly identical Sharpe ratios and GRS stats).
- **$2 \times 2 \times 2 \times 2$:** Joint four-way sort (16 portfolios) so each factor is characteristic-neutral to the other three. Boosts $\mathrm{RMW}$ ($t = 4.09$) at the expense of $\mathrm{CMA}$ ($t = 2.71$), but creates poorly diversified corners and an artificial $0.63$ correlation between $\mathrm{HML}$ and $\mathrm{RMW}$ `(Sec. 5, Table 4)`.

## How It Fits the Field

- **Versus CAPM and FF3 (1993):** A decisive upgrade whenever portfolios tilt on quality/profitability or corporate investment. CAPM intercepts are more dispersed than raw returns ($A|a_i|/A|\bar{r}_i| = 1.26$–$1.55$), and FF3 misses $61\%$–$69\%$ of expected-return variance on Size–OP–Inv portfolios versus $\sim 20\%$ for FF5 `(Sec. 6, Table 5)`.
- **Versus Carhart (1997) / FF6 (2018):** FF5 explicitly omits **momentum** ($\mathrm{UMD}$). In `Sec. 5 (p. 8)`, the authors justify dropping it because momentum slopes are near zero on *these* portfolios—which is expected only because none of these sorts target momentum. On momentum-sorted portfolios, FF5 fails badly, which eventually led Fama and French (2018) to test a six-factor model adding $\mathrm{UMD}$.
- **Versus Hou, Xue, and Zhang's $q$-factor model (2015 / 2012 WP):** The closest competitor—a four-factor model ($R_M - R_F$, Size, quarterly ROE profitability, Investment-to-Assets) built from $2 \times 3 \times 3$ joint sorts, without $\mathrm{HML}$, motivated by neoclassical $q$-theory. Fama and French `(Sec. 9, p. 19)` rightly critique HXZ for evaluating mostly value-weighted univariate anomaly sorts dominated by big stocks (hiding small-cap pricing failures); conversely, external literature notes HXZ's quarterly ROE captures post-earnings-announcement drift better than FF5's annually lagged $OP$.
- **Versus Novy-Marx (2013) and Asness & Frazzini (2013):** Novy-Marx uses *gross profits-to-assets* rather than operating profit minus interest over book equity; Asness & Frazzini show that updating $B/M$ with timely monthly prices (instead of 6–18 month stale December market cap) restores strong standalone value alpha and reverses the "HML is redundant" conclusion.
- **When to use FF5:** Standard benchmark for equity performance attribution and academic alpha checks when exposures to value, profitability/quality, and asset growth matter (add $\mathrm{UMD}$ if the strategy has any trend/momentum tilt).
- **When to skip or be careful:** Do **not** drop $\mathrm{HML}$ blindly in international markets or timely-rebalanced value strategies; do **not** trust FF5 alphas on microcap growth / high-issuance / unprofitable high-investment stocks; and do **not** assume FF5 betas represent true macroeconomic ICAPM state variables rather than an empirical factor summary.

## Digging Deeper

<details>
<summary>Notation &amp; Symbol Glossary</summary>

| Symbol | Meaning / Exact Definition in Paper | Notes |
| --- | --- | --- |
| $R_{Mt} - R_{Ft}$ | Value-weight market return on all sample stocks minus 1-month U.S. T-bill rate | Monthly percent excess return |
| $\mathrm{Size}$ ($M$) | Market cap at end of June (for Size sorts) or end of December of $t-1$ (for $B/M$) | Breakpoints use NYSE stocks only |
| $B/M$ | Book equity at fiscal year-end $t-1$ divided by Dec. $t-1$ market cap | Updated once per year each June |
| $OP$ | Operating profitability: $(\text{Revenues} - \text{COGS} - \text{SG\&A} - \text{Interest}) / B_{t-1}$ | Note: deducts interest expense `(Sec. 3, p. 4)` |
| $Inv$ | Investment: $(\text{Total Assets}_{t-1} - \text{Total Assets}_{t-2}) / \text{Total Assets}_{t-2}$ | Uses asset growth, *not* book-equity growth from Eq. (3) |
| $\mathrm{SMB}$ | Small Minus Big (average of small minus big portfolio returns) | Average of $\mathrm{SMB}_{B/M}, \mathrm{SMB}_{OP}, \mathrm{SMB}_{Inv}$ in $2\times 3$ |
| $\mathrm{HML}$ | High Minus Low $B/M$ (value minus growth) | Equal-weights small and big value legs |
| $\mathrm{HMLO}$ | Orthogonal HML: intercept + residual from regressing $\mathrm{HML}$ on the other 4 factors | Same $a_i, e_{it}, h_i$ as Eq. (5); near-zero mean `(Eq. 6)` |
| $\mathrm{RMW}$ | Robust Minus Weak operating profitability | Equal-weights small and big legs |
| $\mathrm{CMA}$ | Conservative Minus Aggressive investment (low minus high asset growth) | Equal-weights small and big legs |
| $\mathrm{GRS}$ | Gibbons–Ross–Shanken (1989) $F$-statistic testing $H_0: \alpha_1 = \dots = \alpha_N = 0$ | Rejects all models across all 6 test sets `(Table 5)` |
| $A\lvert a_i\rvert / A\lvert\bar{r}_i\rvert$ | Average absolute intercept over average absolute deviation of portfolio mean from grand mean | Unexplained return dispersion in return units ($42\%$–$54\%$ for FF5) |
| $A(\hat{\alpha}_i^2)/A(\hat{\mu}_i^2)$ | Sampling-error-adjusted ratio of squared intercepts to squared expected-return deviations | Analogous to $1 - R^2$ of cross-sectional expected returns ($6\%$–$29\%$ for FF5) |

</details>

<details>
<summary>Assumptions, Edge Cases &amp; Failure Modes</summary>

- **Accounting identity $\neq$ risk factor model:** `Eq. (3)` holds identically under both rational risk pricing and behavioral mispricing `(Sec. 1, p. 1–2)`. Furthermore, linking a constant long-run IRR $r$ to 1-month expected returns requires ruling out strong term-structure effects in expected returns.
- **Empirical proxy slippage:** `Eq. (3)` calls for *expected future* earnings and *expected future* book-equity growth. The authors substitute lagged 1-year accounting values and swap book-equity growth for **total asset growth** because asset growth generates slightly wider return spreads `(Sec. 3, p. 4)`.
- **Premiums live mostly in small stocks:** Across all three factor constructions `(Table 4, Panel A)`, big-stock value and investment premiums are weak or insignificant: in $2\times 3$, $\mathrm{HML}_B = 0.21\%$ ($t=1.69$) and $\mathrm{CMA}_B = 0.22\%$ ($t=2.00$); in $2\times 2\times 2\times 2$, $\mathrm{CMA}_B = 0.07\%$ ($t=1.03$). Almost the entire investment premium comes from small caps ($\mathrm{CMA}_S = 0.45\%, t=5.49$ in $2\times 3$).
- **Characteristics do not always match multivariate slopes:** In 25 Size–B/M `(Tables 7 & 8)`, growth stocks actually have *higher* average $OP$ than value stocks, yet show strongly *negative* $\mathrm{RMW}$ slopes (except megacaps). Likewise, in `Table 6`, value ($\mathrm{HML}$) loads positively on $\mathrm{RMW}$ ($+0.23, t=5.36$) even though value stocks are unconditionally less profitable. Interpreting multivariate slopes naively as firm characteristics leads to wrong conclusions.
- **No transaction costs or shorting frictions:** All factors are frictionless long–short value-weighted portfolios; the largest pricing anomalies and factor spreads sit in microcap short legs (small, unprofitable, rapidly expanding firms), which are the most expensive and hardest to short in practice.
- **Disclosure note:** Both authors disclose being consultants to, board members of, and shareholders in Dimensional Fund Advisors `(p. 1 footnote)`.

</details>

<details>
<summary>Key Quantitative Results (Tables 4, 5, 6, 7, 10, 11)</summary>

#### Monthly Factor Summary Statistics — $2\times 3$ Factors, Jul 1963–Dec 2013 ($N = 606$, `Table 4`)

| Factor | Mean ($\%$/mo) | Std. Dev. ($\%$) | $t$-stat | Small Leg Mean ($t$) | Big Leg Mean ($t$) |
| --- | --- | --- | --- | --- | --- |
| $R_M - R_F$ | $0.50$ | $4.49$ | $2.74$ | — | — |
| $\mathrm{SMB}$ | $0.29$ | $3.07$ | $2.31$ | — | — |
| $\mathrm{HML}$ | $0.37$ | $2.88$ | $3.20$ | $0.53$ ($4.05$) | $0.21$ ($1.69$) |
| $\mathrm{RMW}$ | $0.25$ | $2.14$ | $2.92$ | $0.33$ ($3.06$) | $0.17$ ($1.81$) |
| $\mathrm{CMA}$ | $0.33$ | $2.01$ | $4.07$ | $0.45$ ($5.49$) | $0.22$ ($2.00$) |

#### Factor Spanning Regressions — Each Factor on the Other Four ($2\times 3$, `Table 6`)

| LHS Factor | Intercept ($\%$/mo) | $t(\text{Int})$ | Key Significant Slopes | $R^2$ |
| --- | --- | --- | --- | --- |
| $R_M - R_F$ | $0.82$ | $4.94$ | $\mathrm{SMB}: +0.25$, $\mathrm{RMW}: -0.40$, $\mathrm{CMA}: -0.91$ | $0.24$ |
| $\mathrm{SMB}$ | $0.39$ | $3.23$ | $R_M-R_F: +0.13$, $\mathrm{RMW}: -0.48$ | $0.17$ |
| $\mathrm{HML}$ | **$-0.04$** | **$-0.47$** | $\mathrm{RMW}: +0.23\,(5.36)$, $\mathrm{CMA}: +1.04\,(23.03)$ | $0.51$ |
| $\mathrm{RMW}$ | $0.43$ | $5.45$ | $\mathrm{SMB}: -0.22$, $\mathrm{HML}: +0.20$, $\mathrm{CMA}: -0.44$ | $0.21$ |
| $\mathrm{CMA}$ | $0.28$ | $5.03$ | $R_M-R_F: -0.10$, $\mathrm{HML}: +0.45$, $\mathrm{RMW}: -0.21$ | $0.57$ |

#### FF3 vs. FF5 Summary Fit Across All 6 Test Sets ($2\times 3$ Factors, `Table 5`)

| LHS Portfolios | FF3 GRS | FF5 GRS | FF3 $A\lvert a_i\rvert$ | FF5 $A\lvert a_i\rvert$ | FF3 $A(\hat{\alpha}_i^2)/A(\hat{\mu}_i^2)$ | FF5 $A(\hat{\alpha}_i^2)/A(\hat{\mu}_i^2)$ |
| --- | --- | --- | --- | --- | --- | --- |
| 25 Size–B/M | $3.62$ | $2.84$ | $0.102\%$ | $0.094\%$ | $0.38$ | $0.23$ |
| 25 Size–OP | $2.31$ | $1.87$ | $0.108\%$ | $0.073\%$ | $0.51$ | $0.12$ |
| 25 Size–Inv | $4.56$ | $3.32$ | $0.112\%$ | $0.085\%$ | $0.57$ | $0.29$ |
| 32 Size–B/M–OP | $2.50$ | $2.02$ | $0.152\%$ | $0.134\%$ | $0.35$ | $0.17$ |
| 32 Size–B/M–Inv | $2.72$ | $1.73$ | $0.129\%$ | $0.091\%$ | $0.38$ | $0.18$ |
| 32 Size–OP–Inv | $4.38$ | $2.92$ | $0.182\%$ | $0.103\%$ | $0.69$ | $0.21$ |

*(Note: The 4-factor model dropping $\mathrm{HML}$ produces nearly identical GRS and intercept stats to FF5 in every row of `Table 5`.)*

#### The "Lethal Corner" Alphas ($2\times 3$ Factors, `Tables 7, 10, 11, A2`)

- **25 Size–B/M (Small, Low B/M):** Excess return $0.26\%/\text{mo}$; FF3 $\alpha = -0.49\%$ ($t=-5.18$) $\to$ FF5 $\alpha = -0.29\%$ ($t=-3.31$).
- **25 Size–Inv (Small, High Inv):** Excess return $0.35\%/\text{mo}$; FF3 $\alpha = -0.48\%$ ($t=-7.19$) $\to$ FF5 $\alpha = -0.35\%$ ($t=-5.30$).
- **32 Size–OP–Inv (Small, Low OP, High Inv):** Excess return $-0.09\%/\text{mo}$; FF3 $\alpha = -0.87\%$ ($t=-8.45$) $\to$ FF5 $\alpha = -0.47\%$ ($t=-5.89$).
- **Contrast — Big stocks in High Inv / Low B/M (`Table A3`):** FF5 $\alpha = +0.37\%$ ($t = +5.39$); Big stocks in High OP / High Inv (`Table 11`): FF5 $\alpha = +0.36\%$ ($t = +4.36$).

</details>

<details>
<summary>Open Questions &amp; Broader Literature Context</summary>

- **Corporate actions overlap (`Sec. 8.3, p. 15`):** Average annual asset growth in the top `Inv` quintile reaches $43\%$ for megacaps and $71\%$ for microcaps (`Table 8`), strongly suggesting equity issuance and stock-financed M&A. Whether investment subsumes the net-share-issues and merger anomalies—or only partially overlaps—is left for the companion paper (Fama & French 2016, *Review of Financial Studies*, "Dissecting Anomalies with a Five-Factor Model").
- **Why do big aggressive-investing stocks have *positive* alphas?** Fama & French highlight (`Sec. 9, p. 19`) that any behavioral story claiming investors overpay for rapid asset growth must also explain why large-cap high-investment firms (especially profitable ones, $+0.36\%/\text{mo}$, $t=4.36$) outperform the five-factor model.
- **Forward-looking vs. lagged characteristics (`Sec. 8.1, p. 14`):** Because market prices are forward-looking while $B/M$, $OP$, and $Inv$ are measured with accounting lags, an open question is whether factor loadings align more closely with *future* realizations of profitability and investment than with lagged accounting values.
- **Out-of-sample survival of $\mathrm{HML}$:** Fama & French explicitly flag (`Sec. 7, p. 12`) that $\mathrm{HML}$ redundancy needs testing in pre-1963 U.S. data and international markets—which later work showed did *not* confirm universal redundancy.

</details>
