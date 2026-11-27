import { defineConfig, loadEnv } from 'vite';
import { applySocialMeta } from './social-meta.mjs';
export default defineConfig(({mode})=>{const env={...loadEnv(mode,process.cwd(),''),...process.env};return {plugins:[{name:'static-social-meta',transformIndexHtml(html){return applySocialMeta(html,env)}}]};});
