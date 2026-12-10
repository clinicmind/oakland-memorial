import type { APIRoute } from 'astro';
import { loadExports, csv } from '../../i18n/openDataLoad';
import { worksCsv } from '../../i18n/openData';
export const GET: APIRoute = async () => {
  const d = await loadExports();
  return csv(worksCsv(d.works));
};
