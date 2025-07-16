/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ENDPOINT_ADDRESS: string;
  readonly VITE_CLIENT_ADDRESS: string;
  readonly NODE_ENV: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
