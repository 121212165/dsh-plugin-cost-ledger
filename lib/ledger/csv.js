const HEADER = [
    'timestamp',
    'session_id',
    'model',
    'priced_as',
    'currency',
    'uncached_input',
    'cache_read',
    'cache_write',
    'output',
    'reasoning_tokens',
    'cost_micros',
    'turn',
    'step',
];
function csvField(value) {
    // Spreadsheet formula injection guard: a cell starting with = + - @ or a
    // control character is prefixed with an apostrophe so Excel/Calc treats it
    // as text instead of evaluating it. Then quote only when CSV syntax needs it.
    const guarded = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
    return /[",\r\n]/.test(guarded) ? `"${guarded.replace(/"/g, '""')}"` : guarded;
}
export function toCsv(records) {
    const rows = [HEADER.join(',')];
    for (const record of records) {
        const buckets = record.buckets;
        rows.push([
            record.at,
            record.sessionId,
            record.modelId,
            record.pricedAs,
            record.currency,
            String(buckets.uncachedInput ?? 0),
            String(buckets.cacheRead ?? 0),
            String(buckets.cacheWrite ?? 0),
            String(buckets.output ?? 0),
            String(record.reasoningTokens ?? 0),
            String(record.costMicros),
            String(record.turn),
            String(record.step),
        ]
            .map(csvField)
            .join(','));
    }
    // CRLF + UTF-8 BOM so Excel opens the file without mangling it
    return '\uFEFF' + rows.join('\r\n') + '\r\n';
}
//# sourceMappingURL=csv.js.map