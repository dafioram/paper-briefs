## Verdict

Anarkulova, Cederburg, and O'Doherty (March 2025 revision; SSRN 4590406) challenge two cornerstones of retirement advice—holding bonds and gliding out of equities with age—using a 1,000,000-draw stationary block bootstrap across **39 developed countries from 1890 to 2023** (31,801 country-months). Their headline finding is striking: a static, globally diversified all-equity portfolio (**33% domestic stocks, 67% international stocks, 0% bonds, 0% bills**) beats both a 60/40 balanced fund and a target-date fund (TDF) on retirement wealth, income replacement, financial ruin probability (`7.0%` vs. `19.7%` for the TDF), and bequests. The paper's strongest, cleanest contribution is proving how much **international equity diversification** and **long-horizon real return dynamics** (inflation erosion and positive serial correlation in nominal bonds) change optimal allocations relative to standard domestic IID models. Its more provocative takeaway—"never hold bonds"—rests on narrower foundations: the investment menu only includes *single-country nominal* government bonds (omitting TIPS and global bonds), the benchmarks handicap fixed income by pairing a domestic-only 60/40 and a TDF that drops to `17%` equity late in retirement, Social Security quietly supplies a large inflation-indexed bond floor for the median household, and the model assumes robotic investors who never capitulate during a `52%` median retirement drawdown.

> [!WARNING] Key Caveat
> Compare the benchmarks closely `(Table III)`: **100% Domestic Stocks** requires a `16.3%` equivalent savings rate—slightly *worse* than the **TDF** (`16.1%`)—whereas **33% Domestic / 67% International** drops it to `10.0%`. Much of the paper's headline welfare gain comes from **international diversification**, not purely from dropping bonds.

## Claims vs. Evidence

| Claim | Basis in Paper | Strength & Caveats |
| --- | --- | --- |
| International equity diversification dramatically outperforms domestic-only investing over a full lifecycle | Equivalent savings drops from `16.3%` (100% domestic) to `10.0%` (33/67); ruin probability drops from `17.1%` to `7.0%`; flat optimum across `11%`–`55%` domestic `(Sec. 5.1–5.2, Tables III–IV, Fig. 4)` | **Strong** — Robust across sample screens, risk aversion $\gamma \in [0.5, 10]$, block lengths `12`–`240`, and correlated labor income. International stocks hold a low 30-year correlation with domestic stocks (`0.34`) and near-zero correlation with domestic inflation (`-0.01`) `(Table I)`. |
| Long-horizon nominal government bonds are far riskier in real terms than 1-month IID models imply | 30-year variance ratio rises to `2.30` for bonds vs. `0.75` for international stocks; 30-year bond-stock correlation rises from `0.21` to `0.45`; 30-year inflation correlation is `-0.78` `(Sec. 1, Table I, Fig. 1)` | **Strong for nominal domestic bonds; incomplete for fixed income broadly** — Well-documented historically, but the asset menu excludes **TIPS** (inflation-indexed bonds) and **international/global bonds**, which directly address the domestic inflation tail driving bond ruin (`62.8%` TDF ruin in the top inflation quintile, `Appendix C.2`). |
| A static 33/67 all-equity portfolio beats QDIAs (60/40 Balanced and TDF) on wealth, ruin risk, and utility | TDF needs `16.1%` savings (`+61%`) and Balanced needs `19.3%` (`+93%`) to match `10.0%` in Optimal; ruin is `7.0%` vs. `16.9%` (Balanced) and `19.7%` (TDF) `(Sec. 5.1–5.2, Tables III–IV)` | **Moderate (benchmark- and assumption-sensitive)** — Balanced (`60/40`) has *0%* international stocks, and the TDF glides down to just `17%` equity in retirement `(Fig. 2)`, more conservative than many real-world TDFs (e.g., 30%–40% floors). Also relies on a median couple whose Social Security + SSI already acts as a large real-annuity floor `(Sec. 4.3)`. |
| Age-based glidepaths and valuation-timing rules add almost no value over a fixed all-equity split | Optimal age-based strategy holds `27%` bills only briefly at age 65 (`0%` by age 70) and needs `>9.9%` savings; $P/D$ timing adds `9%` bonds only in the top quintile (`9.7%` savings) `(Sec. 5.3, Table VI, Fig. 6)` | **Moderate** — Clean result *inside* the static-contribution / fixed-4%-rule framework, though the paper concedes full dynamic programming (jointly optimizing consumption, savings, and portfolio weights over wealth and market state) is intractable under block bootstrapping `(Sec. 5.3)`. |
| Even with leverage, investors should lever equities rather than a 60/40 portfolio (countering Asness 1996) | At `1.40%` retail margin spread, optimal is `55%` borrowing on `34/66` equity (`10.0%` savings vs. `24.4%` for levered domestic 60/40); bonds enter (`15%`) only at `0.37%` derivative spread with `100%` leverage `(Sec. 5.4.4, Table VII Panel M, Table C.IV)` | **Mixed** — Fair test of *retail* margin costs, but compares Asness's *domestic-only* 60/40 against *globally diversified* levered equities, and still omits TIPS/global bonds. At institutional/futures funding (`0.37%`), bonds do re-enter the optimal mix. |
| All-equity is "safer" than QDIAs despite painful drawdowns | 95th-percentile retirement drawdown is `74%` (Optimal) vs. `89%` (TDF); mean/median retirement drawdown is `48%/52%` (Optimal) vs. `40%/35%` (TDF) `(Sec. 5.2.3, Table V)` | **Weak on practical/behavioral safety** — Optimal wins the extreme 95th-percentile *real* tail (hyperinflation/war bond wipeouts in pooled countries), but inflicts a `52%` median retirement drawdown vs. `35%` for TDF. The model assumes zero panic-selling or contribution cuts. |

## Core Idea & Key Mechanics

### 1. Why standard lifecycle models love bonds—and why this one doesn't

Traditional lifecycle models (e.g., Cocco, Gomes, and Maenhout 2005) typically calibrate asset returns from **short-horizon (monthly/annual) IID U.S. moments** and exclude international stocks. Under 1-month moments (`Table I`, `Fig. 1 Panel A`), bonds look like a low-volatility (`9.51%` SD), low-correlation (`0.21`) diversifier against domestic stocks (`23.26%` SD).

When Anarkulova et al. instead preserve multi-decade time-series dependencies using a **stationary block bootstrap** (Politis & Romano 1994; geometric block length averaging **120 months / 10 years**) across **39 developed economies** (`1890–2023`), two forces flip the math (`Sec. 5.6, Fig. 7`):
1. **Long-horizon real bond risk:** Persistent inflation regimes cause nominal bond variance to *expand* over long horizons (`VR(30) = 2.30`), real returns to average just `0.95%/yr`, and 30-year correlation with domestic stocks to jump to `0.45` (`Table I`).
2. **International stocks as the superior diversifier:** Value-weighted non-domestic developed stocks earn `7.03%/yr` real, mean-revert over long horizons (`VR(30) = 0.75`), maintain a steady `0.34` 30-year correlation with domestic stocks, and hedge domestic inflation (`-0.01` correlation vs. `-0.78` for bonds) because foreign returns + real exchange rate movements offset local currency debasement.

```mermaid
flowchart LR
  Data["39 Developed Countries (1890-2023): 31,801 Country-Months"] --> Boot["Stationary Block Bootstrap (Mean Block = 120 Months)"]
  Income["Stochastic Labor Income (Guvenen et al. 2021) + SSA Mortality"] --> Sim["1,000,000 Lifecycle Simulations (Age 25 to Death)"]
  Boot --> Sim
  Sim --> Opt["Grid Search Over Fixed Weights w (No Leverage, w >= 0)"]
  Opt --> Result["Optimal: 33% Dom / 67% Intl / 0% Bonds / 0% Bills"]
```

### 2. Household utility and optimization problem

A U.S. couple (starting age 25, retiring at age 65 / $T_{\text{ret}} = 480$ months, surviving to $T_{\max} = \max\{T_f, T_m\}$) maximizes expected CRRA utility over monthly real retirement consumption $C_t$ and terminal bequest $B = W_{T_{\max}}$ `(Sec. 4.2, Eqs. 1–10)`:

$$
\max_{\{w\}} \; \mathbb{E}_0 \left[ \sum_{t = T_{\text{ret}} + 1}^{T_{\max}} \delta^t \frac{\bigl(C_t / \sqrt{H_t}\bigr)^{1-\gamma}}{1-\gamma} + \delta^{T_{\max}} \theta \frac{(B + k)^{1-\gamma}}{1-\gamma} \right]
$$

subject to no shorting or leverage ($\mathbf{1}'w = 1$, $w \ge 0$), starting wealth $W_0 = 0$, portfolio return $R_t^p = w' R_t$, and wealth/spending dynamics `(Eqs. 7–9)`:

$$
W_{t+1} =
\begin{cases}
W_t(1 + R_{t+1}^p) + S_{t+1} & t \le T_{\text{ret}} \\
(W_t - D_{t+1})(1 + R_{t+1}^p) & t > T_{\text{ret}}
\end{cases},
\qquad
C_{t+1} = \max\{D_{t+1} + SS_{t+1},\; SSI_{t+1}\}
$$

where pre-retirement savings are $S_t^i = \frac{1}{12} r_c Y_\tau^i$ ($r_c = 10\%$ when annual earnings $Y_\tau^i$ ≥ \$15,000), retirement withdrawals follow Bengen's 4% rule $D_{t+1} = \min\{\frac{1}{12} r_w W_{T_{\text{ret}}},\, W_t\}$ ($r_w = 4\%$), and utility parameters are $\gamma = 3.84$, $\delta = 1$, $\theta = 2{,}360 \times 12^\gamma$, and luxury bequest threshold $k$ = \$490,000 (2022 USD, from De Nardi, French, & Jones 2010).

### 3. Welfare comparison via Equivalent Savings Rate

Because raw expected utility numbers aren't intuitive, the authors compare strategies via the **equivalent savings rate** `(Sec. 4.4, p. 16)`: how much of pre-retirement income a couple in an alternative strategy must save to match the expected retirement utility of saving `10.0%` in the optimal `33/67` strategy.

## How It Fits the Field

- **Culmination of the Anarkulova–Cederburg–O'Doherty trilogy (`3594660` → `4227132` → `4590406`):** In [Stocks for the Long Run?](../anarkulova-2022-stocks-long-run/) (`SSRN 3594660`, *JFE* 2022), the authors built the 39-country dataset and 120-month block bootstrap to show that *single-country domestic* equities have a `12.1%` 30-year real loss probability (`43%` optimal equity vs. an inflation-protected asset, but `99%` vs. nominal cash). In [The Safe Withdrawal Rate](../anarkulova-2025-safe-withdrawal-rate/) (`SSRN 4227132`, *JPEF* 2025, with Richard Sias), they added domestic bonds/bills and SSA couple mortality tables to show the traditional 4% rule suffers `17.4%` ruin risk in domestic `60/40` (`2.26%` SWR at 5% ruin; `1.85%` in 100% domestic stocks)—without yet testing globally diversified static portfolios. **This paper is Part 3**, synthesizing both predecessors into a full lifecycle CRRA utility model with Social Security floors and unlocking **international stocks**—showing that global equity diversification (`33/67`) tames the single-country tail from Part 1 and slashes Part 2's 4%-rule ruin rate from `17.4%` down to `7.0%`. (For Cederburg's separate work on *tax-account* diversification between Roth and Traditional accounts, see [Tax Uncertainty and Retirement Savings Diversification](../brown-2017-tax-uncertainty-retirement/).)
- **Versus classic lifecycle theory (Samuelson 1969; Merton 1969; Cocco, Gomes, & Maenhout 2005):** Standard incomplete-markets models recommend gliding from high equities (when bond-like human capital dominates wealth) toward bonds in retirement. Anarkulova et al. show in `Fig. 7` that the classic downward glidepath *reappears* if you restrict the model to domestic assets + 1-month IID returns—and disappears once you add international stocks and 10-year return blocks. Even in their age-varying optimization (`Fig. 6`), equity stays `100%` until age 65, dips briefly to `73%` (`27%` bills) to buffer 4%-rule sequence-of-returns risk, and returns to `100%` by age 70 (an *upward* / rising-equity glidepath in retirement, echoing Pfau & Kitces).
- **Versus Asness (1996, *"Why Not 100% Equities?"*):** Asness argues investors wanting higher expected returns should lever a higher-Sharpe stock/bond mix rather than concentrate in equities. Anarkulova et al. test this directly (`Sec. 5.4.4, Table VII Panel M`): at realistic retail margin spreads (`1.40%`–`6.50%`), bonds still get `0%` weight because borrowing costs wipe out the thin real bond yield (`0.95%`). Only at near-riskless derivative spreads (`0.37%`, zero fees) do bonds enter at `15%` alongside `100%` leverage.
- **Versus modern retirement planning (TIPS ladders, dynamic withdrawals, behavioral guardrails):** Practitioners (e.g., Wade Pfau, Ben Felix, AQR) note that modern U.S. retirees have access to **TIPS** (which lock in positive real yields and eliminate the `-0.78` inflation correlation driving the paper's bond disasters) and **flexible spending rules**—and that in real life, an investor who sells a `100%` equity portfolio halfway through a `-50%` crash ends up far worse off than a TDF investor who stays invested.
- **When to use / trust this paper:** Strong evidence *against* extreme home bias (overweighting domestic stocks requires high conviction in "American exceptionalism," `Sec. 5.5, Table C.V`), strong evidence against overly bond-heavy retirement glidepaths (`17%` equity in late retirement creates severe longevity and inflation ruin risk), and a reminder to model **real, long-horizon, non-IID returns**.
- **When to be skeptical / skip the literal prescription:** Do **not** treat `0%` bonds as a universal rule if (i) you have access to **TIPS** or global hedged bonds, (ii) Social Security covers only a small fraction of your retirement spending (high-net-worth or early-retirement households), or (iii) you cannot emotionally tolerate a `50%+` real portfolio drawdown during retirement without abandoning the plan.

## Digging Deeper

<details>
<summary>Notation &amp; Symbol Glossary</summary>

| Symbol | Meaning | Base Value / Notes |
| --- | --- | --- |
| $R_t$ | $4 \times 1$ vector of monthly gross real returns (Dom. stocks, Intl. stocks, Bonds, Bills) | Local-currency nominal returns deflated by local CPI `(Eq. 16, Appendix A)` |
| $w$ | $4 \times 1$ portfolio weight vector ($\mathbf{1}'w = 1, w \ge 0$) | Optimal static: $(0.33, 0.67, 0, 0)'$ |
| $T_{\text{ret}}, T_{\max}$ | Retirement month ($480$, age 65) and last-survivor death month | Median last-survivor age `88.9`, 95th pct `100.0` `(Table C.I)` |
| $r_c, Y_{\min}$ | Working-year savings rate and minimum annual earnings threshold | $r_c = 10\%$, $Y_{\min}$ = \$15,000 (2022 USD) |
| $r_w$ | Initial annual withdrawal rate under Bengen's 4% rule | $r_w = 4\%$ of $W_{T_{\text{ret}}}$, held constant in real terms `(Eq. 8)` |
| $SS_t, SSI_t$ | Monthly Social Security benefit and Supplemental Security Income floor | 2022 SSA formula; SSI floor \$1,261/mo couple, \$841/mo single |
| $\gamma, \delta$ | CRRA relative risk aversion and monthly subjective discount factor | $\gamma = 3.84$ (De Nardi et al. 2010); $\delta = 1$ |
| $\theta, k$ | Bequest intensity and luxury-good bequest curvature parameter | $\theta = 2{,}360 \times 12^\gamma$; $k$ = \$490,000 (2022 USD) |
| $H_t$ | Household size in month $t$ ($1$ or $2$) | Consumption scaled by $\sqrt{H_t}$ |
| $b$ | Mean block length in stationary block bootstrap (geometric distribution) | $b = 120$ months (10 years); tested `12`–`240` |
| $\mathrm{VR}(h)$ | Poterba–Summers variance ratio at $h$-year horizon vs. 1-year variance | Bonds: `2.30` at 30 yr; Intl. stocks: `0.75` at 30 yr `(Table I)` |

</details>

<details>
<summary>Assumptions, Edge Cases &amp; Failure Modes</summary>

- **Omitted fixed-income asset classes:** Bonds are strictly domestic 10-year nominal sovereigns `(Appendix A.4)`. **TIPS / inflation-linked bonds**, corporate bonds, and **internationally diversified bonds** are not in the choice set—giving stocks global diversification while leaving bonds exposed to single-country inflation and sovereign default (e.g., Germany 1923 & 1948 `-90%`, Argentina `-1.66%/mo`, Chile Period I `-0.92%/mo`, Greece 2012 `-53.8%` haircut, Türkiye `-0.79%/mo` in `Table II` and `Appendix A.4`).
- **Country-month equal weighting:** The bootstrap draws starting country-months uniformly across the 31,801-observation panel (`Sec. 4.4`), treating 1947–1966 Argentina or 2010–2023 Türkiye identically to the U.S. or U.K. (`Table VII Panel B` checks post-WWII, population $\ge 0.5\%$ of world, and market-cap/GDP $\ge 0.5$ screens, and `Sec. 5.5` checks pure U.S. data—all still yield `0%` bonds, though bond-wipeout tails heavily affect the *magnitude* of the 95th-percentile drawdown advantage).
- **Implicit bond floor from Social Security & SSI:** Median simulated couples save only `$0.24M` lifetime (`Sec. 5.2.1`) and receive inflation-indexed Social Security plus an SSI floor (`$1,261/mo`). Because Social Security is a non-tradeable real annuity, holding `100%` stocks in the 401(k) still leaves total retirement income heavily cushioned by government-backed real cash flows. Households relying mostly on portfolio withdrawals (early retirees / high-wealth investors) have far less implicit fixed-income protection.
- **No behavioral friction or panic selling:** Investors never deviate from the strategy during `50%+` drawdowns, never reduce contributions during recessions, and rebalance monthly with zero taxes, zero transaction costs, and zero foreign dividend withholding taxes.
- **No pre-retirement consumption utility & partial equilibrium:** Utility `(Eq. 1)` only evaluates retirement consumption and bequest; pre-retirement consumption is unmodeled (`Sec. 4.1, p. 11`). Equilibrium price effects from trillions of TDF dollars shifting out of bonds into equities are also ignored (`Footnote 22`).
- **Market closure handling (`Appendix A.2.1, Table A.III`):** Across 35 historical stock exchange closures (wars, revolutions, crises), when black-market prices are unavailable, the authors assign the entire multi-month real return to the *first* month and `0%` to the remaining months—assuming an investor could somehow trade at a hypothetical fund's immediate mark-to-market price during wartime closures.

</details>

<details>
<summary>Key Quantitative Results (Tables I, III, IV, V, VII, C.V)</summary>

#### Strategy Comparison — 1,000,000 Bootstrap Draws, 10% Base Savings (`Tables III, IV, V`)

| Strategy | Weights (Dom / Intl / Bond / Bill) | Equiv. Savings Rate | Mean (Med.) Ret. Wealth | Mean Repl. Rate | Ruin Prob. | Mean (Med.) Bequest | Ret. Drawdown Mean / Med. / 95th |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Optimal** | `33 / 67 / 0 / 0` | `10.0%` | `$1.07M` (`$0.74M`) | `1.24` | **`7.0%`** | `$2.94M` (`$1.03M`) | `48%` / `52%` / `74%` |
| **TDF (QDIA)** | Glidepath (`17%` eq. late ret.) | `16.1%` | `$0.77M` (`$0.55M`) | `1.03` | `19.7%` | `$0.72M` (`$0.27M`) | `40%` / `35%` / `89%` |
| **Domestic Stocks** | `100 / 0 / 0 / 0` | `16.3%` | `$1.02M` (`$0.61M`) | `1.18` | `17.1%` | `$2.61M` (`$0.59M`) | `62%` / `63%` / `96%` |
| **Balanced (QDIA)** | `60 / 0 / 40 / 0` | `19.3%` | `$0.71M` (`$0.48M`) | `0.99` | `16.9%` | `$1.10M` (`$0.35M`) | `50%` / `47%` / `92%` |
| **Bills** | `0 / 0 / 0 / 100` | `56.2%` | `$0.27M` (`$0.23M`) | `0.70` | `38.9%` | `$0.08M` (`$0.02M`) | `46%` / `42%` / `98%` |

#### Conditional Ruin Probabilities in Adverse Quintiles (`Appendix C.2, Fig. C.1`)

- **Top longevity quintile (longest-lived couples):** Optimal `14.9%` vs. Domestic Stocks `29.4%`, Balanced `32.2%`, TDF `41.2%`.
- **Worst domestic stock return quintile in retirement:** Optimal `18.9%` vs. TDF `39.6%`, Balanced `45.9%`, Domestic Stocks `52.4%`.
- **Highest inflation quintile in retirement:** Optimal `15.3%` vs. Domestic Stocks `38.9%`, Balanced `51.1%`, TDF `62.8%`.

#### Sensitivity to "American Exceptionalism" Beliefs (`Sec. 5.5, Table C.V`)

- `0%` probability US is "special" (full 39-country sample): `33%` US / `67%` Intl / `0%` Bonds.
- `50%` probability US is "special": `60%` US / `40%` Intl / `0%` Bonds (roughly global market-cap weights).
- `90%` probability US is "special": `96%` US / `4%` Intl / `0%` Bonds.
- `100%` probability (US sample only): `100%` US / `0%` Intl / `0%` Bonds.

</details>

<details>
<summary>Open Questions &amp; Broader Context</summary>

- **Revision history note:** The earlier 2023 SSRN draft (38 developed countries) found an optimal split near **50% domestic / 50% international** (`0%` bonds); this March 2025 revision (39 developed countries through 2023, updated lifecycle calibration) shifts the base optimum to **33% domestic / 67% international** (`0%` bonds), reinforcing that the exact domestic/international split is relatively flat (`11%`–`55%` domestic all within `0.5%` equivalent savings, `Fig. 4`) while the `0%` bond conclusion persists across both drafts.
- **How would TIPS + global hedged bonds change the result?** Testing an expanded asset menu with inflation-linked bonds and currency-hedged global sovereigns remains the single biggest unanswered empirical question—especially for retirees in low-inflation reserve-currency regimes.
- **Policy tension for QDIAs (`Sec. 1, Sec. 6`):** Under the Pension Protection Act (`29 CFR § 2550.404c-5`), default 401(k) funds are legally nudged toward age-based stock/bond mixes (`$3.5T` in TDF AUM by end-2023). Even if regulators allowed all-equity QDIAs, solving the behavioral abandonment problem during `-50%` equity bear markets remains unresolved.

</details>
