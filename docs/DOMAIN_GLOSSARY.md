# MotorLover domain glossary

This glossary implements the binding terms in the V1 execution plan. It is a
contract document, not a substitute for research evidence.

| Term | Meaning in MotorLover |
| --- | --- |
| Engine family | A recognized engineering lineage spanning related engines. |
| Engine variant | A distinct canonical engine identity created by an official code or a material engineering/calibration difference. A vehicle or model year alone is not enough. |
| Engine revision | A documented, qualified change within one engine variant that does not warrant a new canonical identity. |
| Vehicle model | The vehicle lineage, such as Honda Integra. |
| Vehicle generation | A particular generation of a vehicle model. |
| Vehicle variant | A market-, trim-, body-, or model-year-specific vehicle identity when required to support an application. |
| Application | The many-to-many relationship connecting an engine variant or revision with a vehicle variant. It carries context such as market, years, transmission, and calibration. |
| Claim | One atomic assertion about an entity or application. It preserves source-facing values and units, qualifying context, provenance, review state, and public evidence state. |
| Qualifier | Context that prevents a value being over-generalized: market, years, revision, application, transmission, fuel, rating standard, engine speed, test condition, or a documented custom condition. |
| Source | A registered publication, dataset, document, page, or media record. A source always has a canonical URL or stable identifier, a context of authority, coverage, access method, reuse status, and limitations. |
| Locator | The precise source location used to reopen a claim: a page, section, table, figure, timestamp, API path, or archive reference. |
| Evidence state | The public confidence label: Verified, Best-supported, Disputed, Approximate, Unknown, or Calculated. It describes evidence, not editorial workflow. |
| Workflow state | The editorial position of a record: research assembly, adversarial review, owner release, published, returned for research, or rejected. |
| Conflict | A retained comparison of two or more claims. A resolution can prefer an interpretation but cannot delete contrary evidence. |
| Calculation | A reproducible derived value with its formula version, source claim inputs, stored precision, display rounding, and freshness status. |
| Release packet | The owner-facing summary that supports an approve, return, or reject decision. |
