'use client';

import React from 'react';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';

const SystemAdminLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	return <KbProtectedMainLayout>{children}</KbProtectedMainLayout>;
};

export default SystemAdminLayout;
