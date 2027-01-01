import assert from 'node:assert/strict';
import test from 'node:test';

import { callTool } from '../src/index.ts';

const satReport = 'amazon_sat_report';
const profitTables = new Set(['amazon_profit_by_date', 'amazon_profit_by_sku_and_date']);

function search(query: string): string[] {
    const result = callTool('exports_sources_get', { query });
    assert.equal(result.isError, undefined);
    const { data } = result.structuredContent as { data: { sources: readonly { tableName: string }[] } };
    return data.sources.map(source => source.tableName);
}

test('should put both Profit tables first for general reporting queries', () => {
    // given
    const queries = ['sales', 'traffic', 'revenue', 'profit', 'units sold', 'page views'];

    // when / then
    for (const query of queries) {
        assert.deepEqual(new Set(search(query).slice(0, 2)), profitTables, query);
    }
});

test('should find Amazon SAT Report by identity or an explicit reconciliation request', () => {
    // given
    const queries = [
        'b5c98456cd',
        'b5c98456cd92ae7ef31e8e7b081ccd0dd332319ca9dc99b96b186cbd6fa1b64b',
        'Amazon SAT Report',
        satReport,
        'Seller Central Business Report',
        'Reconcile my Seller Central Business Report by child ASIN',
        'Seller Central Business Reports',
        'Reconcile Seller Central Business Reports by child ASIN'
    ];

    // when / then
    for (const query of queries) {
        assert.equal(search(query)[0], satReport, query);
    }
});

test('should explain how to count sales and sessions for a child ASIN with multiple parents', () => {
    // given
    const sourceId = 'b5c98456cd';

    // when
    const result = callTool('exports_source_get', { sourceId });

    // then
    assert.equal(result.isError, undefined);
    const { data } = result.structuredContent as { data: { source: { description: string } } };
    assert.match(data.source.description, /sum sales and sessions across those rows/);
});
