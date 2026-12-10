import type { APIRoute } from 'astro';
import { loadExports, csv } from '../../i18n/openDataLoad';
import { factsCsv } from '../../i18n/openData';
export const GET: APIRoute = async () => {
  const d = await loadExports();
  return csv(factsCsv(d.facts));
};
