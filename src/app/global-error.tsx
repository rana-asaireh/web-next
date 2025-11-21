'use client';

export default function GlobalError({
	error
}: {
	error: unknown;
}): React.ReactNode {
	// eslint-disable-next-line no-console
	console.error('Full Error:', error);

	return <p>Something went wrong.</p>;
}
