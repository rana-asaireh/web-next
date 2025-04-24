import React from 'react';
import JbMainLayout from '@core/ui/components/jb-main-layout/jb-main-layout';

const RootLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	return <JbMainLayout>{children}</JbMainLayout>;
};

export default RootLayout;
