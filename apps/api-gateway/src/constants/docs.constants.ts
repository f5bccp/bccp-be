const OPENAPI_FILE = 'openapi.json';

export enum DocsRoute {
  DOCS = '/docs',
  SWAGGER = `${DocsRoute.DOCS}/swagger`,
  OPENAPI = `${DocsRoute.DOCS}/${OPENAPI_FILE}`,
  OPENAPI_RELATIVE = `./${OPENAPI_FILE}`,
}
