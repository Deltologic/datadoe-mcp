import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { callTool } from '../src/index.ts';

interface ToolSchema {
    readonly description?: string;
    readonly maximum?: number;
    readonly properties?: Readonly<Record<string, ToolSchema>>;
    readonly items?: ToolSchema;
    readonly anyOf?: readonly ToolSchema[];
    readonly required?: readonly string[];
}

const tools = JSON.parse(readFileSync(new URL('../scheme/mcp-tools.json', import.meta.url), 'utf8')) as {
    tools: readonly {
        name: string;
        description?: string;
        inputSchema?: ToolSchema;
        outputSchema?: ToolSchema;
        annotations?: { openWorldHint?: boolean; readOnlyHint?: boolean };
    }[];
};
const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');

function dataOf(type: string): Record<string, unknown> {
    const result = callTool('actions_details_schema_get', { type });
    assert.equal(result.isError, undefined);
    const structured = result.structuredContent as { summary: string; data: Record<string, unknown> };
    const text = result.content[0];
    assert.equal(text?.type, 'text');
    assert.equal(typeof text?.text, 'string');
    const textData = JSON.parse(text.text.slice(text.text.indexOf('\n\n') + 2)) as Record<string, unknown>;
    assert.deepEqual(textData, structured.data);
    assert.match(structured.summary, /description, result, group, item limit and group guides/);
    return structured.data;
}

test('should return listing documentation in the text and structured result', () => {
    const data = dataOf('AMAZON_LISTINGS_UPDATE');

    assert.equal(data.type, 'AMAZON_LISTINGS_UPDATE');
    assert.equal(typeof data.description, 'string');
    assert.match(String(data.description), /https:\/\/www\.datadoe\.com\/hub\//);
    assert.equal(data.result, 'Confirmation that Amazon accepted the Action.');
    assert.deepEqual(data.group, { id: 'listings', label: 'Listings' });
    assert.equal(data.maxItems, 50);
    assert.equal(data.docsPageName, 'Action types: Listings');
    const guides = data.guides as readonly { title: string }[];
    assert.ok(guides.some(guide => guide.title === 'Listing images'));
    assert.equal(Object.hasOwn(guides[0] ?? {}, 'markdown'), false);
});

test('should return a null item limit when every call counts as one item', () => {
    const data = dataOf('AMAZON_ADS_CAMPAIGNS_FIND');

    assert.equal(data.maxItems, null);
    assert.equal(data.docsPageName, 'Action types: Amazon Ads Campaign management');
});

test('should advertise read, add and clear for both Sponsored Display exclusion lists', () => {
    // given
    const inventory = JSON.parse(readFileSync(new URL('../scheme/mcp-tools.json', import.meta.url), 'utf8')) as {
        tools: readonly {
            name: string;
            inputSchema?: { properties?: Record<string, { enum?: readonly string[] }> };
        }[];
    };
    const details = inventory.tools.find(tool => tool.name === 'actions_details_schema_get');

    // when / then
    for (const resource of ['DOMAIN', 'APP']) {
        for (const operation of ['FIND', 'ADD', 'CLEAR']) {
            const type = `AMAZON_ADS_SD_${resource}_LIST_${operation}`;
            assert.ok(details?.inputSchema?.properties?.type?.enum?.includes(type), type);
            const data = dataOf(type);
            assert.equal(data.type, type);
            assert.deepEqual(data.group, {
                id: 'ads-sd-brand-safety',
                label: 'Sponsored Display brand safety'
            });
        }
    }
});

test('should advertise the 14 AMC custom models Actions', () => {
    // given
    const inventory = JSON.parse(readFileSync(new URL('../scheme/mcp-tools.json', import.meta.url), 'utf8')) as {
        tools: readonly {
            name: string;
            inputSchema?: { properties?: Record<string, { enum?: readonly string[] }> };
        }[];
    };
    const details = inventory.tools.find(tool => tool.name === 'actions_details_schema_get');
    const types = [
        'AMAZON_ADS_AMC_ML_INPUT_CHANNELS_FIND',
        'AMAZON_ADS_AMC_ML_INPUT_CHANNELS_ADD',
        'AMAZON_ADS_AMC_ML_INPUT_CHANNELS_REMOVE',
        'AMAZON_ADS_AMC_TRAINED_MODELS_FIND',
        'AMAZON_ADS_AMC_TRAINED_MODELS_ADD',
        'AMAZON_ADS_AMC_TRAINED_MODELS_REMOVE',
        'AMAZON_ADS_AMC_INFERENCE_JOBS_FIND',
        'AMAZON_ADS_AMC_INFERENCE_JOBS_ADD',
        'AMAZON_ADS_AMC_INFERENCE_JOBS_REMOVE',
        'AMAZON_ADS_AMC_MODELED_DATASETS_FIND',
        'AMAZON_ADS_AMC_MODELED_DATASETS_ADD',
        'AMAZON_ADS_AMC_MODELED_DATASETS_REMOVE',
        'AMAZON_ADS_AMC_MODELED_DATASET_UPLOAD_JOBS_FIND',
        'AMAZON_ADS_AMC_MODELED_DATASET_UPLOAD_JOBS_ADD'
    ];

    // when / then
    for (const type of types) {
        assert.ok(details?.inputSchema?.properties?.type?.enum?.includes(type), type);
        const data = dataOf(type);
        assert.equal(data.type, type);
        assert.deepEqual(data.group, {
            id: 'ads-amc-custom-models',
            label: 'AMC custom models'
        });
    }
});

test('should publish the v1 input limits of the AMC custom models Actions', () => {
    // given
    interface InputSchema {
        readonly pattern?: string;
        readonly maxItems?: number;
        readonly maxLength?: number;
        readonly enum?: readonly string[];
        readonly items?: InputSchema;
        readonly properties?: Readonly<Record<string, InputSchema>>;
    }
    const inputs = (type: string): Readonly<Record<string, InputSchema>> => {
        const schema = dataOf(type).jsonSchema as InputSchema | undefined;
        assert.ok(schema?.properties, type);
        return schema.properties;
    };

    // when
    const dataset = inputs('AMAZON_ADS_AMC_MODELED_DATASETS_ADD');
    const model = inputs('AMAZON_ADS_AMC_TRAINED_MODELS_ADD');
    const job = inputs('AMAZON_ADS_AMC_INFERENCE_JOBS_ADD');

    // then
    const datasetName = new RegExp(dataset.name?.pattern ?? '');
    assert.equal(datasetName.test('conversion_scores_1'), true);
    assert.equal(datasetName.test('Bad-Name'), false);
    assert.equal(model.environment?.maxItems, 100);
    assert.equal(model.hyperParameters?.maxItems, 100);
    assert.equal(model.name?.maxLength, 63);
    assert.equal(job.environment?.maxItems, 100);
    assert.deepEqual(job.containerExecutionParameters?.items?.properties?.key?.enum, ['maxPayloadInMB']);
});

test('should publish an AMC input channel example that reads an audience table', () => {
    // given
    const markdown = readFileSync(new URL('../scheme/actions.md', import.meta.url), 'utf8');
    const json = readFileSync(new URL('../scheme/actions.json', import.meta.url), 'utf8');
    const guide = markdown.slice(markdown.indexOf('#### Guide: AMC custom models'));

    // when
    const example = JSON.parse(/```json\n([\s\S]*?)\n```/.exec(guide)?.[1] ?? '{}') as {
        configuredModelAlgorithmAssociationArn?: string;
        query?: { sql?: string };
    };

    // then
    assert.equal(example.query?.sql, 'SELECT user_id FROM conversions_for_audiences');
    assert.equal(example.configuredModelAlgorithmAssociationArn, '<CONFIGURED_MODEL_ALGORITHM_ASSOCIATION_ARN>');
    assert.ok(json.includes('SELECT user_id FROM conversions_for_audiences'));
    assert.equal(json.includes('SELECT user_id FROM conversions\\"'), false);
});

test('should return schemas for both advertised External Fulfillment return Actions', () => {
    const inventory = JSON.parse(
        readFileSync(new URL('../scheme/mcp-tools.json', import.meta.url), 'utf8')
    ) as {
        tools: readonly {
            name: string;
            inputSchema?: { properties?: Record<string, { enum?: readonly string[] }> };
        }[];
    };
    const details = inventory.tools.find(tool => tool.name === 'actions_details_schema_get');
    const advertised = details?.inputSchema?.properties?.type?.enum ?? [];
    for (const type of [
        'AMAZON_EXTERNAL_FULFILLMENT_RETURNS_FIND',
        'AMAZON_EXTERNAL_FULFILLMENT_RETURNS_GET'
    ]) {
        assert.ok(advertised.includes(type), type);
        const data = dataOf(type);
        assert.equal(data.type, type);
        assert.equal(typeof data.description, 'string');
        assert.equal(typeof data.jsonSchema, 'object');
        assert.ok(data.jsonSchema);
    }
    const shipment = dataOf('AMAZON_EXTERNAL_FULFILLMENT_SHIPMENTS_GET');
    assert.equal(shipment.type, 'AMAZON_EXTERNAL_FULFILLMENT_SHIPMENTS_GET');
});

test('should return schemas for the advertised Amazon Ads moderation Actions', () => {
    const inventory = JSON.parse(
        readFileSync(new URL('../scheme/mcp-tools.json', import.meta.url), 'utf8')
    ) as {
        tools: readonly {
            name: string;
            inputSchema?: { properties?: Record<string, { enum?: readonly string[] }> };
        }[];
    };
    const details = inventory.tools.find(tool => tool.name === 'actions_details_schema_get');
    const advertised = details?.inputSchema?.properties?.type?.enum ?? [];
    for (const type of [
        'AMAZON_ADS_MODERATIONS_ADD',
        'AMAZON_ADS_MODERATIONS_FIND',
        'AMAZON_ADS_AD_MODERATIONS_FIND'
    ]) {
        assert.ok(advertised.includes(type), type);
        const data = dataOf(type);
        assert.equal(data.type, type);
        assert.deepEqual(data.group, { id: 'ads-moderations', label: 'Moderations' });
        assert.equal(typeof data.description, 'string');
        assert.equal(typeof data.jsonSchema, 'object');
        assert.ok(data.jsonSchema);
    }
    const find = dataOf('AMAZON_ADS_MODERATIONS_FIND');
    assert.match(JSON.stringify(find.jsonSchema), /accountScope/);
    const validate = dataOf('AMAZON_ADS_BRAND_STORE_PAGES_VALIDATE');
    assert.match(JSON.stringify(validate.jsonSchema), /videoComponents/);
    assert.match(JSON.stringify(validate.jsonSchema), /workflow/);
});

test('should return schemas for every advertised Amazon AWD Action', () => {
    const inventory = JSON.parse(
        readFileSync(new URL('../scheme/mcp-tools.json', import.meta.url), 'utf8')
    ) as {
        tools: readonly {
            name: string;
            inputSchema?: { properties?: Record<string, { enum?: readonly string[] }> };
        }[];
    };
    const details = inventory.tools.find(tool => tool.name === 'actions_details_schema_get');
    const advertised = (details?.inputSchema?.properties?.type?.enum ?? []).filter(type =>
        type.startsWith('AMAZON_AWD_')
    );
    assert.equal(advertised.length, 14);
    for (const type of advertised) {
        const data = dataOf(type);
        assert.equal(data.type, type);
        assert.deepEqual(data.group, { id: 'amazon-awd', label: 'Amazon AWD' });
        assert.match(String(data.description), /US Seller Central only/);
        assert.equal(typeof data.jsonSchema, 'object');
        assert.ok(data.jsonSchema);
    }
});

test('should list every Studio tool in the public inventory', () => {
    const studioTools = tools.tools.filter(tool => tool.name.startsWith('studio_'));
    assert.equal(studioTools.length, 20);
    for (const tool of studioTools) {
        assert.match(readme, new RegExp(`\`${tool.name}\``));
    }
});

test('should mark the Flow webhook tools that send results to external URLs', () => {
    const webhookTools = tools.tools.filter(tool => tool.name.startsWith('studio_webhooks_'));
    assert.deepEqual(webhookTools.map(tool => tool.name).sort(), [
        'studio_webhooks_create',
        'studio_webhooks_delete',
        'studio_webhooks_list',
        'studio_webhooks_update'
    ]);
    for (const tool of webhookTools) {
        const sendsOut = tool.name === 'studio_webhooks_create' || tool.name === 'studio_webhooks_update';
        assert.equal(tool.annotations?.openWorldHint, sendsOut, tool.name);
        assert.equal(tool.annotations?.readOnlyHint, tool.name === 'studio_webhooks_list', tool.name);
    }
});

test('should publish the webhook triggers of a Flow as read-only', () => {
    const tool = tools.tools.find(listed => listed.name === 'studio_webhook_triggers_list');
    assert.ok(tool);
    assert.equal(tool.annotations?.readOnlyHint, true);
    assert.equal(tool.annotations?.openWorldHint, false);
    assert.match(tool.description ?? '', /updating the Flow/);
});

test('should publish path schemas and explain how to execute and read a Flow', () => {
    // given
    const solution = tools.tools.find(tool => tool.name === 'studio_solutions_get');
    const execute = tools.tools.find(tool => tool.name === 'studio_solutions_execute');
    const status = tools.tools.find(tool => tool.name === 'studio_executions_get');
    const output = tools.tools.find(tool => tool.name === 'studio_executions_output_get');

    // when
    const solutionSchema = solution?.outputSchema?.properties?.data?.anyOf?.[0];
    const pathFields = solutionSchema?.properties?.paths?.items?.required;

    // then
    assert.ok(pathFields?.includes('inputSchema'));
    assert.ok(pathFields?.includes('outputSchema'));
    assert.ok(execute?.inputSchema?.required?.includes('inputVariant'));
    assert.ok(execute?.inputSchema?.required?.includes('input'));
    assert.match(execute?.inputSchema?.properties?.inputVariant?.description ?? '', /studio_solutions_get/);
    assert.match(execute?.inputSchema?.properties?.input?.description ?? '', /input schema/);
    assert.match(execute?.description ?? '', /studio_executions_output_get/);
    assert.match(status?.description ?? '', /studio_executions_output_get/);
    assert.deepEqual(output?.inputSchema?.required, ['executionId']);
    assert.ok(output?.inputSchema?.properties?.offset);
});

test('should describe Studio log pagination and Organization-wide execution filters', () => {
    const logs = tools.tools.find(tool => tool.name === 'studio_executions_logs_get');
    const list = tools.tools.find(tool => tool.name === 'studio_executions_list');
    assert.ok(logs?.inputSchema);
    assert.ok(list?.inputSchema);
    assert.equal(logs.inputSchema.properties?.page?.maximum, 10_004);
    assert.deepEqual(logs.inputSchema.required, ['executionId']);
    assert.ok(!list.inputSchema.required?.includes('solutionId'));
    for (const filter of ['solutionId', 'solutionType', 'status', 'trigger', 'queuedFrom', 'queuedTo']) {
        assert.ok(list.inputSchema.properties?.[filter], filter);
    }
});

test('should describe the first blocked account on a live write', () => {
    const actionsStart = tools.tools.find(tool => tool.name === 'actions_start');
    assert.ok(actionsStart?.description);
    assert.match(actionsStart.description, /The rejection names the first account that blocks the request/);
    assert.match(
        actionsStart.description,
        /A dry run of a write Action still validates and returns a warning for each Read only account the caller can access/
    );
    assert.doesNotMatch(actionsStart.description, /The rejection names each account/);
});

test('should publish the seller-fulfilled refund Action with marketplace currency totals', () => {
    // given
    const inventory = JSON.parse(
        readFileSync(new URL('../scheme/mcp-tools.json', import.meta.url), 'utf8')
    ) as {
        tools: readonly {
            name: string;
            inputSchema?: { properties?: Record<string, { enum?: readonly string[] }> };
        }[];
    };
    const details = inventory.tools.find(tool => tool.name === 'actions_details_schema_get');

    // when
    const advertised = details?.inputSchema?.properties?.type?.enum ?? [];
    const data = dataOf('AMAZON_ORDERS_REFUND');
    const schema = data.jsonSchema as {
        $defs?: {
            ActionRequestOrderRefund?: {
                required?: readonly string[];
                properties?: { currency?: { type?: string; pattern?: string; const?: string } };
            };
        };
    };
    const refund = schema.$defs?.ActionRequestOrderRefund;
    const currency = refund?.properties?.currency;

    // then
    assert.ok(advertised.includes('AMAZON_ORDERS_REFUND'));
    assert.equal(data.type, 'AMAZON_ORDERS_REFUND');
    assert.equal(data.maxItems, 50);
    assert.deepEqual(data.group, { id: 'orders', label: 'Orders' });
    assert.match(String(data.description), /in any marketplace\. Use the currency of the marketplace/);
    assert.match(String(data.description), /REST API accepts up to 200 refund lines\. MCP accepts up to 50/);
    assert.match(String(data.description), /totals for the refunded quantity/);
    assert.ok(refund?.required?.includes('currency'));
    assert.equal(currency?.const, undefined);
    assert.ok(currency?.pattern);
    for (const code of ['USD', 'EUR', 'GBP', 'JPY']) assert.match(code, new RegExp(currency.pattern));
    for (const code of ['eur', 'EURO', '']) assert.doesNotMatch(code, new RegExp(currency.pattern));
    const refunds = (
        data.jsonSchema as {
            properties?: { refunds?: { maxItems?: number } };
        }
    ).properties?.refunds;
    assert.equal(refunds?.maxItems, 50);
    const stored = JSON.parse(
        readFileSync(new URL('../scheme/actions.json', import.meta.url), 'utf8')
    ) as {
        actions: readonly {
            type: string;
            maxItems?: { api?: number; mcp?: number };
            detailsJsonSchema?: { properties?: { refunds?: { maxItems?: number } } };
        }[];
    };
    const storedRefund = stored.actions.find(action => action.type === 'AMAZON_ORDERS_REFUND');
    assert.equal(storedRefund?.maxItems?.api, 200);
    assert.equal(storedRefund?.detailsJsonSchema?.properties?.refunds?.maxItems, 200);
});

test('should publish the DSP queries and separate proposed deal removal limits', () => {
    // given
    const entries = [
        ['PROPOSAL_DESTINATIONS_FIND', null],
        ['PROPOSALS_FIND', null],
        ['PROPOSED_DEALS_FIND', null],
        ['PROPOSED_DEAL_HISTORICAL_VERSIONS_FIND', null],
        ['PROPOSED_DEALS_REMOVE', 10],
        ['PROPOSED_DEAL_REVISIONS_REMOVE', 15]
    ] as const;

    // when / then
    for (const [suffix, limit] of entries) {
        const type = `AMAZON_ADS_DSP_SUPPLIER_${suffix}`;
        const data = dataOf(type);
        assert.equal(data.type, type);
        assert.equal(data.maxItems, limit);
        assert.deepEqual(data.group, { id: 'ads-dsp-proposals', label: 'DSP supplier proposals' });
        for (const name of ['actions_details_schema_get', 'actions_start']) {
            const tool = tools.tools.find(candidate => candidate.name === name);
            assert.ok(JSON.stringify(tool?.inputSchema).includes(type), type);
        }
    }
});

/** The JSON Schema keywords the result schemas use. An unknown keyword fails the test. */
function matchesSchema(schema: unknown, value: unknown): boolean {
    const node = schema as Readonly<Record<string, unknown>>;
    const isObject = typeof value === 'object' && value !== null && !Array.isArray(value);
    const record = (isObject ? value : {}) as Readonly<Record<string, unknown>>;
    const typeOf = (item: unknown): string => {
        if (item === null) return 'null';
        if (Array.isArray(item)) return 'array';
        return Number.isInteger(item) ? 'integer' : typeof item;
    };
    const rules: Readonly<Record<string, (rule: never) => boolean>> = {
        anyOf: (rule: readonly unknown[]) => rule.some(branch => matchesSchema(branch, value)),
        not: (rule: unknown) => !matchesSchema(rule, value),
        const: (rule: unknown) => value === rule,
        enum: (rule: readonly unknown[]) => rule.includes(value),
        type: (rule: string | readonly string[]) =>
            [rule].flat().some(type => type === typeOf(value) || (type === 'number' && typeof value === 'number')),
        required: (rule: readonly string[]) => !isObject || rule.every(key => key in record),
        properties: (rule: Readonly<Record<string, unknown>>) =>
            Object.entries(rule).every(([key, nested]) => !(key in record) || matchesSchema(nested, record[key])),
        items: (rule: unknown) => !Array.isArray(value) || value.every(item => matchesSchema(rule, item)),
        minItems: (rule: number) => !Array.isArray(value) || value.length >= rule,
        maxItems: (rule: number) => !Array.isArray(value) || value.length <= rule,
        minLength: (rule: number) => typeof value !== 'string' || value.length >= rule,
        minimum: (rule: number) => typeof value !== 'number' || value >= rule,
        maximum: (rule: number) => typeof value !== 'number' || value <= rule,
        additionalProperties: (rule: unknown) => {
            assert.deepEqual(rule, {});
            return true;
        },
        $schema: () => true,
        description: () => true,
        format: () => true
    };
    return Object.entries(node).every(([keyword, rule]) => {
        const check = rules[keyword];
        assert.ok(check, `Unsupported keyword: ${keyword}`);
        return check(rule as never);
    });
}

test('should publish result schemas that check previews, pages and writes of AMC custom models', () => {
    // given
    const resources = {
        ML_INPUT_CHANNELS: ['mlInputChannels', 'mlInputChannelId'],
        TRAINED_MODELS: ['trainedModels', 'trainedModelId'],
        INFERENCE_JOBS: ['trainedModelInferenceJobs', 'trainedModelInferenceJobId'],
        MODELED_DATASETS: ['modeledDatasets', 'modeledDatasetId'],
        MODELED_DATASET_UPLOAD_JOBS: ['modeledDatasetUploadJobs', 'modeledDatasetUploadJobId']
    } as const;
    const state = { status: 'CREATE_IN_PROGRESS', statusReason: null, pending: true };
    const failure = {
        status: 'ERROR',
        code: 'EXECUTION_FAILED',
        message: 'In use',
        success: [],
        error: [{ index: 0, code: 'CONFLICT', message: 'In use' }]
    };
    const accepts = (type: string, value: unknown): boolean => {
        const { resultJsonSchema } = dataOf(type) as { resultJsonSchema?: unknown };
        assert.ok(resultJsonSchema, type);
        return matchesSchema(resultJsonSchema, value);
    };

    // when / then
    for (const [resource, [listKey, idField]] of Object.entries(resources)) {
        const find = `AMAZON_ADS_AMC_${resource}_FIND`;
        const item = { ...state, [idField]: 'id-1' };
        assert.equal(accepts(find, { [listKey]: [item], nextToken: 'page-2' }), true, find);
        assert.equal(accepts(find, { [listKey]: [], nextToken: null }), true, find);
        assert.equal(accepts(find, { [listKey]: [] }), false, find);
        assert.equal(accepts(find, { [listKey]: [state], nextToken: null }), false, find);
        const operations = resource === 'MODELED_DATASET_UPLOAD_JOBS' ? ['ADD'] : ['ADD', 'REMOVE'];
        for (const type of operations.map(operation => `AMAZON_ADS_AMC_${resource}_${operation}`)) {
            assert.equal(accepts(type, { success: [{ index: 0, ...item }], error: [] }), true, type);
            assert.equal(accepts(type, failure), true, type);
            assert.equal(accepts(type, null), true, type);
            assert.equal(accepts(type, { success: [{}], error: [] }), false, type);
            assert.equal(accepts(type, { success: [{ index: 0, ...state }], error: [] }), false, type);
            assert.equal(accepts(type, { dryRun: true, submitted: false }), false, type);
        }
    }
    const upload = 'AMAZON_ADS_AMC_MODELED_DATASET_UPLOAD_JOBS_ADD';
    const preview = {
        dryRun: true,
        submitted: false,
        confirmationKey: 'amc.key',
        cleanRoomId: 'room-1',
        cleanRoomEligibility: 'CHECKED_AT_EXECUTION',
        resource: 'MODELED_DATASET_UPLOAD_JOBS',
        operation: 'ADD',
        overwrite: true,
        updateStrategy: 'OVERWRITE_EXISTING_DATA',
        dependencies: {
            modeledDatasetId: 'dataset-1',
            source: { trainedModelDataSource: { trainedModelId: 'model-1' } }
        }
    };
    assert.equal(accepts(upload, preview), true);
    for (const key of Object.keys(preview)) {
        const malformed = Object.fromEntries(Object.entries(preview).filter(([name]) => name !== key));
        assert.equal(accepts(upload, malformed), false, key);
    }
});

test('should declare resultJsonSchema only for Actions that publish a result schema', () => {
    // given
    const inventory = JSON.parse(readFileSync(new URL('../scheme/mcp-tools.json', import.meta.url), 'utf8')) as {
        tools: readonly { name: string; description: string; outputSchema?: unknown }[];
    };
    const tool = (name: string) => inventory.tools.find(candidate => candidate.name === name);

    // when / then
    assert.equal('resultJsonSchema' in dataOf('AMAZON_LISTINGS_UPDATE'), false);
    assert.ok(JSON.stringify(tool('actions_details_schema_get')?.outputSchema).includes('resultJsonSchema'));
    assert.ok(tool('actions_start')?.description.includes('AMC custom models ADD and REMOVE Actions also need a dry run'));
});

test('should advertise US automatic video preferences only for campaign updates', () => {
    // given
    const campaigns = (type: string): ToolSchema | undefined =>
        (dataOf(type).jsonSchema as ToolSchema).properties?.campaigns?.items;

    // when
    const update = campaigns('AMAZON_ADS_CAMPAIGNS_UPDATE');
    const add = campaigns('AMAZON_ADS_CAMPAIGNS_ADD');

    // then
    assert.deepEqual(update?.properties?.optOuts?.required, ['videoExtension']);
    assert.deepEqual(update?.properties?.optOuts?.properties?.videoExtension, {
        type: 'array',
        maxItems: 1,
        items: { type: 'string', const: 'AUTO_ASSEMBLED' }
    });
    assert.equal(add?.properties?.optOuts, undefined);
});

test('should explain upsert recovery with the tool error text, because MCP clients get no HTTP status', () => {
    for (const name of ['cogs_upsert', 'vendor_code_upsert']) {
        // when
        const tool = tools.tools.find(candidate => candidate.name === name);
        const texts = [tool?.description, tool?.inputSchema?.properties?.updateId?.description];

        // then
        for (const text of texts) {
            assert.ok(text, name);
            assert.match(text, /error whose text/);
            assert.match(text, /Wait 30 seconds, then call the tool with the same rows and that updateId/);
            assert.match(text, /check saves nothing and uses no AI Token/);
            assert.doesNotMatch(text, /HTTP|Retry-After|\b(?:429|504)\b/);
        }
        assert.match(tool?.description ?? '', /rate limit stops the check, wait and repeat it with the same updateId/);
    }
});

test('should say which vendor codes an upsert leaves out of its count', () => {
    // when
    const description = tools.tools.find(tool => tool.name === 'vendor_code_upsert')?.description ?? '';

    // then
    assert.match(description, /newer code and lists the ASIN or SKU in supersededVendorCodes/);
    assert.match(description, /deleted the code in the meantime, missingVendorCodes lists the ASIN or SKU/);
    assert.match(description, /upsertedCount leaves both out/);
});

test('should list every hosted tool in the README', () => {
    // given
    const listed = new Set([...readme.matchAll(/^\| `([a-z_]+)` \|/gm)].map(match => match[1]));

    // when
    const missing = tools.tools.map(tool => tool.name).filter(name => !listed.has(name));

    // then
    assert.deepEqual(missing, []);
    assert.match(readme, /`work_task_cancel` \| Work \| Stops the future scheduled messages/);
});

test('should describe vendor projections per order source and the order total rule', () => {
    // given
    const scheme = JSON.parse(readFileSync(new URL('../scheme/data-scheme.json', import.meta.url), 'utf8')) as {
        sources: readonly { id: string; name: string }[];
    };
    const projectedColumns = (sourceName: string): ReadonlyMap<string, string> => {
        const source = scheme.sources.find(candidate => candidate.name === sourceName);
        assert.ok(source, sourceName);
        const columns = new Map<string, string>();
        for (let page = 1, totalPages = 1; page <= totalPages; page += 1) {
            const result = callTool('exports_source_get', { sourceId: source.id, page });
            assert.equal(result.isError, undefined);
            const { data } = result.structuredContent as {
                data: {
                    columns: readonly { name: string; description: string }[];
                    columnsMeta: { totalPages: number };
                };
            };
            totalPages = data.columnsMeta.totalPages;
            for (const column of data.columns) {
                if (column.name.startsWith('projected_')) columns.set(column.name, column.description);
            }
        }
        assert.equal(columns.size, 3);
        return columns;
    };

    // when
    const orders = projectedColumns('Vendor Purchase Orders').get('projected_product_revenue_value') ?? '';
    const directFulfillment =
        projectedColumns('Vendor Direct Fulfillment Orders').get('projected_product_revenue_value') ?? '';
    const totals = projectedColumns('Vendor PO margins');

    // then
    assert.match(orders, /ordered quantity times net_cost_amount/);
    assert.match(directFulfillment, /tax-exclusive net price times the ordered item units/);
    for (const description of [orders, directFulfillment]) {
        assert.match(description, /cancelled order keeps its projected revenue/);
    }
    for (const description of totals.values()) {
        assert.match(description, /NULL unless uploaded_cogs_complete is true/);
        assert.match(description, /all lines must use one currency/);
    }
    assert.match(totals.get('projected_product_revenue_value') ?? '', /source is REGULAR.*source is DIRECT_FULFILLMENT/);
});
