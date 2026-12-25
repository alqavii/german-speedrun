// The cloud save exactly as the server runs it (api/progress.mjs), but with a pretend store in memory. Nothing leaves this computer.
// Used by test/save.mjs and test/page.mjs.
import { registerHooks } from 'node:module';

export const cloud = globalThis.cloud = new Map();
const store = `const c = globalThis.cloud;
  export const get = async path => c.has(path) ? { statusCode: 200, stream: new Blob([c.get(path)]).stream() } : null;
  export const put = async (path, text) => { c.set(path, text); return { pathname: path }; };
  export const del = async path => { c.delete(path); };`;
registerHooks({ resolve: (name, context, next) => name === '@vercel/blob' ? { url: 'data:text/javascript,' + encodeURIComponent(store), format: 'module', shortCircuit: true } : next(name, context) });
export const load = (url = new URL('../api/progress.mjs', import.meta.url).href) => import(url);
