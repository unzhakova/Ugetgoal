import CaseLayout, { CaseFigure } from "@/components/site/CaseLayout";
import conversionMetrics from "@assets/cases/saas/conversion-metrics.png";
import funnelStages from "@assets/cases/saas/funnel-stages.png";
import scenarioForecast from "@assets/cases/saas/scenario-forecast.png";

export default function Saas() {
  return (
    <CaseLayout
      title="SaaS profitability forecast"
      meta="Unit economics · funnel analysis · scenario modelling"
      lead="A data-driven analysis of a marketing funnel for a SaaS business: conversion rate benchmarks, cost forecasting and scenario modelling. The findings helped the client make informed decisions and avoid unprofitable investments."
    >
      <section>
        <h2>Objective</h2>
        <p>
          The client approached me to act as a fractional CMO, with the initial goal of managing and
          optimizing advertising efforts. Before executing their strategy, I analysed the marketing
          funnel, unit economics and potential profitability to check whether the business model was
          sustainable at all.
        </p>
      </section>

      <section>
        <h2>Approach</h2>
        <p>I evaluated the entire funnel, from awareness to monetization, focusing on:</p>
        <ul>
          <li>conversion rates at each stage;</li>
          <li>average costs of user acquisition and retention;</li>
          <li>forecasted profitability based on realistic, industry-standard metrics.</li>
        </ul>
        <p>
          Using industry benchmarks and historical data, I calculated the cost of acquiring 1,000
          paying users under three scenarios — pessimistic, optimistic and realistic. The analysis
          covered cost per impression, install and retention; conversion at installation, retention
          and monetization; and the total reach and budget required.
        </p>
      </section>

      <CaseFigure
        src={conversionMetrics}
        alt="Table of funnel metrics with industry benchmarks and sources: conversion from reach to install, cost per impression, cost per install, day 30 retention, customer acquisition cost."
        label="Conversion Metrics and Cost Analysis"
      />
      <CaseFigure
        src={funnelStages}
        alt="Table of funnel stages — awareness, acquisition, interest, retention, monetization — with target action, average conversion rate and whether improvement is possible."
        label="Funnel Stages and Improvement Opportunities"
      />
      <CaseFigure
        src={scenarioForecast}
        alt="Table comparing three scenarios — most pessimistic, most optimistic and target — with conversion, cost, users needed and money needed for 1,000 paying users."
        label="Scenario-Based Forecasting for Customer Acquisition"
      />

      <section>
        <h2>Outcome</h2>
        <p>
          Under the client’s current business model, profitability was not feasible in the
          foreseeable future. With achievable conversion rates and moderate costs, the forecast
          estimated <span className="case__term">$333K to acquire 1,000 paying users</span>. This
          insight allowed the client to reconsider the approach before investing heavily in
          advertising.
        </p>
      </section>
    </CaseLayout>
  );
}
