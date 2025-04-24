import React from 'react';

export default function RootLayout({
	children
}: Readonly<{children: React.ReactNode}>): React.ReactElement {
	return <>{children}</>;
}
