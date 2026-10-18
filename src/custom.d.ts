declare module '*.css';
declare module '*.scss';
declare module '*.png';
declare module '*.jpg';

interface ImportMeta {
  readonly env: Record<string, any>;
}
