/**
 * External sources for the knowledge lessons. Every URL was fetched successfully (HTTP 200) while writing v3.3.0;
 * scripts/check-sources.mjs re-checks them. Labels are the page titles (kept in English, as published).
 */
const S = (url, org, label) => ({ url, org, label });

export const SRC = {
  invBroker: S("https://www.investor.gov/introduction-investing/investing-basics/glossary/broker", "U.S. SEC – Investor.gov", "Glossary: Broker"),
  invExchange: S("https://www.investor.gov/introduction-investing/investing-basics/glossary/exchange", "U.S. SEC – Investor.gov", "Glossary: Exchange"),
  brokerCheck: S("https://brokercheck.finra.org/", "FINRA", "BrokerCheck – check a broker's registration"),
  fcaCfd: S("https://www.fca.org.uk/firms/contract-for-differences", "UK Financial Conduct Authority (FCA)", "Contract for differences"),
  fcaCobs: S("https://handbook.fca.org.uk/handbook/cobs22/cobs22s5", "UK Financial Conduct Authority (FCA)", "COBS 22.5 – restrictions on CFDs for retail clients (incl. the standard risk warning)"),
  esmaCfd: S("https://www.esma.europa.eu/press-news/esma-news/esma-agrees-prohibit-binary-options-and-restrict-cfds-protect-retail-investors", "European Securities and Markets Authority (ESMA)", "ESMA agrees to prohibit binary options and restrict CFDs to protect retail investors"),
  esmaInvestor: S("https://www.esma.europa.eu/investor-corner", "European Securities and Markets Authority (ESMA)", "Investor corner"),
  cftcFx: S("https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/fraudadv_forex.html", "U.S. Commodity Futures Trading Commission (CFTC)", "Foreign currency (forex) fraud advisory"),
  invFx: S("https://www.investor.gov/introduction-investing/investing-basics/glossary/foreign-exchange-market", "U.S. SEC – Investor.gov", "Glossary: Foreign exchange market"),
  invCrypto: S("https://www.investor.gov/additional-resources/spotlight/crypto-assets", "U.S. SEC – Investor.gov", "Crypto assets"),
  fcaCrypto: S("https://www.fca.org.uk/investsmart/crypto-basics", "UK Financial Conduct Authority (FCA)", "Crypto basics"),
  cftcVc: S("https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/understand_risks_of_virtual_currency.html", "U.S. Commodity Futures Trading Commission (CFTC)", "Understand the risks of virtual currency trading"),
  cftcFutures: S("https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/FuturesMarketBasics/index.htm", "U.S. Commodity Futures Trading Commission (CFTC)", "Futures market basics"),
  invFutures: S("https://www.investor.gov/introduction-investing/investing-basics/glossary/futures-contract", "U.S. SEC – Investor.gov", "Glossary: Futures contract"),
  krakenSpecs: S("https://support.kraken.com/articles/4844359082772-linear-multi-collateral-derivatives-contract-specifications", "Kraken Support", "Linear multi-collateral derivatives contract specifications (perpetuals, funding, mark price)"),
  krakenGlossary: S("https://support.kraken.com/articles/4975925630484-derivatives-trading-glossary", "Kraken Support", "Glossary of derivatives trading terms"),
  krakenContract: S("https://support.kraken.com/articles/contract-specifications", "Kraken Support", "Derivatives contract specifications (ticks and tick size)"),
  krakenLev: S("https://support.kraken.com/articles/360022835651-leverage-margining-summary-derivatives", "Kraken Support", "Leverage & margining in derivatives"),
  krakenLiq: S("https://support.kraken.com/articles/4402283092244-liquidation-faq-derivatives", "Kraken Support", "Derivatives liquidation FAQ"),
  invShort: S("https://www.investor.gov/introduction-investing/investing-basics/glossary/short-sale", "U.S. SEC – Investor.gov", "Glossary: Short sale"),
  invOrders: S("https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders", "U.S. SEC – Investor.gov", "Types of orders"),
  invMarketOrder: S("https://www.investor.gov/introduction-investing/investing-basics/glossary/market-order", "U.S. SEC – Investor.gov", "Glossary: Market order"),
  invLimitOrder: S("https://www.investor.gov/introduction-investing/investing-basics/glossary/limit-order", "U.S. SEC – Investor.gov", "Glossary: Limit order"),
  invStopOrder: S("https://www.investor.gov/introduction-investing/investing-basics/glossary/stop-order", "U.S. SEC – Investor.gov", "Glossary: Stop order"),
  invStopLimit: S("https://www.investor.gov/introduction-investing/investing-basics/glossary/stop-limit-order", "U.S. SEC – Investor.gov", "Glossary: Stop-limit order"),
  invMarketPrice: S("https://www.investor.gov/introduction-investing/investing-basics/glossary/market-price", "U.S. SEC – Investor.gov", "Glossary: Market price"),
  invLeverage: S("https://www.investor.gov/introduction-investing/investing-basics/glossary/leverage", "U.S. SEC – Investor.gov", "Glossary: Leverage"),
  invMargin: S("https://www.investor.gov/introduction-investing/investing-basics/glossary/margin-account", "U.S. SEC – Investor.gov", "Glossary: Margin account"),
  invMarginCall: S("https://www.investor.gov/introduction-investing/investing-basics/glossary/margin-call", "U.S. SEC – Investor.gov", "Glossary: Margin call"),
  invVolatility: S("https://www.investor.gov/introduction-investing/investing-basics/glossary/volatility", "U.S. SEC – Investor.gov", "Glossary: Volatility"),
  invLiquidity: S("https://www.investor.gov/introduction-investing/investing-basics/glossary/liquidity-or-marketability", "U.S. SEC – Investor.gov", "Glossary: Liquidity (or marketability)"),
  invSpread: S("https://www.investor.gov/introduction-investing/investing-basics/glossary/bid-ask-spread", "U.S. SEC – Investor.gov", "Glossary: Bid-ask spread"),
  invCommission: S("https://www.investor.gov/introduction-investing/investing-basics/glossary/commission", "U.S. SEC – Investor.gov", "Glossary: Commission"),
  invDayTrading: S("https://www.investor.gov/introduction-investing/investing-basics/glossary/day-trading", "U.S. SEC – Investor.gov", "Glossary: Day trading"),
  pepCosts: S("https://pepperstone.com/en/trading/costs-and-fees", "Pepperstone", "Trading costs and fees (spreads, commissions, swaps)"),
  pepSwap: S("https://pepperstone.com/en/insights/guides/risk-management/what-are-swaps-how-to-calculate-swaps", "Pepperstone", "Forex swaps explained: how they are calculated"),
  pepSlip: S("https://pepperstone.com/en/insights/guides/risk-management/what-is-slippage", "Pepperstone", "What is slippage?"),
  pepPip: S("https://pepperstone.com/en-eu/learn-to-trade/trading-guides/what-is-pip-value/", "Pepperstone", "What is pip value?"),
  okxFunding: S("https://www.okx.com/en-us/help/perps-funding-fee-mechanism", "OKX Help Center", "Perpetual futures funding fee mechanism"),
  cftcGlossary: S("https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/CFTCGlossary/index.htm", "U.S. Commodity Futures Trading Commission (CFTC)", "CFTC glossary (pip, tick, support, resistance …)"),
};

/** All distinct source URLs (for scripts/check-sources.mjs). */
export const ALL_URLS = Array.from(new Set(Object.values(SRC).map((s) => s.url)));
