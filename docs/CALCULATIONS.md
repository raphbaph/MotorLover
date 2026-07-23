# Calculation policy (WP‑06)

The calculation library is pure and versioned. Every result is labeled
`Calculated`, keeps the exact stored value, carries the input claim IDs, and
stores a separately rounded display value. A calculation refuses to combine
inputs with different `contextKey` values; market, revision, rating standard,
and test-condition ambiguity must be resolved before a derived metric is
created.

Formula version: `1.0.0`

| Formula | Definition | Output unit |
| --- | --- | --- |
| Specific power | power ÷ displacement | kW/L |
| Specific torque | torque ÷ displacement | Nm/L |
| Bore-to-stroke ratio | bore ÷ stroke | ratio |
| Mean piston speed | 2 × stroke × rpm ÷ 60 | m/s |
| Brake mean effective pressure | 4π × torque ÷ displacement | bar |
| Power density | power ÷ engine mass | kW/kg |
| Torque density | torque ÷ engine mass | Nm/kg |
| Percentage change | (current − previous) ÷ |previous| × 100 | % |

The library accepts common original units for power, torque, volume, and
length, but calculations normalize them internally. It does not rewrite the
source claim: original PS, hp, kgf·m, or other units remain in the claim’s raw
value and raw unit.
