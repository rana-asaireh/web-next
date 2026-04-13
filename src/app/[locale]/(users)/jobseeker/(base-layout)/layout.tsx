'use client';

import React from 'react';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';

const JobSeekerBaseLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	return <KbProtectedMainLayout>{children}</KbProtectedMainLayout>;
};

export default JobSeekerBaseLayout;
