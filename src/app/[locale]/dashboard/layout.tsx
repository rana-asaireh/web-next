import React from 'react';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';

const RootLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	return <KbProtectedMainLayout>{children}</KbProtectedMainLayout>;
};

export default RootLayout;
