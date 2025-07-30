import React from 'react';
import KbMainLayout from '@core-adapter/_lib/components/kb-main-layout/kb-main-layout';

const RootLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	return <KbMainLayout>{children}</KbMainLayout>;
};

export default RootLayout;
