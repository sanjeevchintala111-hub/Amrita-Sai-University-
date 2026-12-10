import { handleApiRequest, handleCorsPreflight } from '../backend/apiHandler.js';

/**
 * Vercel Serverless Function entrypoint for all /api/* routes.
 */
export default async function handler(req, res) {
  if (handleCorsPreflight(req, res)) {
    return;
  }
  await handleApiRequest(req, res);
}
