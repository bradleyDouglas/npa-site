import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'px51anoq',
    dataset: 'production',
  },
  deployment: {
    autoUpdates: true,
    appId: 'eplk8yo5qkani1thyluqn88g',
  },
  typegen: {
    enabled: true,
    path: '../{app,components,lib,sanity}/**/*.{ts,tsx}',
    schema: 'schema.json',
    generates: '../sanity.types.ts',
    overloadClientMethods: true,
  },
})
