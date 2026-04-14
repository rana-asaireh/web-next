import React from 'react';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';

const DownloadFilesLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	return <KbProtectedMainLayout sideNavItems={[]}>{children}</KbProtectedMainLayout>;
};

export default DownloadFilesLayout;
