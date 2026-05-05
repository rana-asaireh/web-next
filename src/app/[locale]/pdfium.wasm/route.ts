import {readFile} from 'node:fs/promises';
import path from 'node:path';

export const runtime = 'nodejs';

export async function GET(): Promise<Response> {
	const wasmPath = path.join(process.cwd(), 'public', 'pdfium.wasm');
	const wasmBuffer = await readFile(wasmPath);
	const wasmBinary = new Uint8Array(wasmBuffer);

	return new Response(wasmBinary, {
		headers: {
			'Content-Type': 'application/wasm',
			// Cache aggressively; file is version-pinned via npm.
			'Cache-Control': 'public, max-age=31536000, immutable'
		}
	});
}
