import type { APIRoute } from 'astro';
import { loadExports, json } from '../../i18n/openDataLoad';
import { envelope } from '../../i18n/openData';
export const GET: APIRoute = async () => {
  const d = await loadExports();
  return json(envelope('timeline', d.timeline));
};
