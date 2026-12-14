import 'dotenv/config';
import { INITIAL_BUILDS, INITIAL_GRAPHICS, INITIAL_WRITING } from '../../frontend/src/data/portfolioData.js';
import { requireSupabase } from '../src/config/supabase.js';
import { buildToRow, graphicToRow, writingToRow } from '../src/utils/portfolio.js';

const client = requireSupabase();

async function seedCollection(table, records, mapper) {
  const { count, error: countError } = await client
    .from(table)
    .select('id', { count: 'exact' })
    .limit(1);
  if (countError) {
    throw new Error(`Unable to check the ${table} table.`, { cause: countError });
  }

  if (count > 0) {
    console.log(`${table}: already contains ${count} records; skipping.`);
    return;
  }

  const rows = records.map((record, index) => mapper(record, index));
  const { error } = await client.from(table).insert(rows);
  if (error) {
    throw new Error(`Unable to insert initial records into the ${table} table.`, { cause: error });
  }
  console.log(`${table}: seeded ${rows.length} records.`);
}

try {
  await seedCollection('builds', INITIAL_BUILDS, buildToRow);
  await seedCollection('graphics', INITIAL_GRAPHICS, graphicToRow);
  await seedCollection('writing', INITIAL_WRITING, writingToRow);
} catch (error) {
  const cause = error.cause || error;
  console.error(error.message || 'Portfolio seed failed.');
  console.error(JSON.stringify({
    message: cause.message || '(Supabase returned no error message)',
    code: cause.code,
    details: cause.details,
    hint: cause.hint,
    status: cause.status,
  }, null, 2));
  process.exitCode = 1;
}
