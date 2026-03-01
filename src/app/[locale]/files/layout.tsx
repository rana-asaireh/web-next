import React from 'react';
import KbProtectedBaseLayout from '@theme/_lib/components/kb-main-layout/kb-protected-base-layout';

const FilesLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	return <KbProtectedBaseLayout sideNavItems={[]}>{children}</KbProtectedBaseLayout>;
};

export default FilesLayout;
