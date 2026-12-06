import type { APIRoute, GetStaticPaths } from 'astro';
import { PDF_ALIAS, PDF_FILE, resumePdf } from '../../pdf';

export const getStaticPaths: GetStaticPaths = () => [
  { params: { name: PDF_FILE } },
  { params: { name: PDF_ALIAS } },
];

export const GET: APIRoute = async () =>
  new Response(await resumePdf(), { headers: { 'Content-Type': 'application/pdf' } });
