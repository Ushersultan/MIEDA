import { rm } from 'node:fs/promises';
// This archive is streamed from the website through the remote media catalog.
// Exclude its MP4 files from the native bundle; the web deployment keeps them.
await rm(new URL('../dist/media/messages-prophete/', import.meta.url), { recursive: true, force: true });
console.log('Remote sermon archive excluded from the Android asset bundle.');
