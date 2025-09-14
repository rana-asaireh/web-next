'use client';

import React from 'react';
import KbMainLayout from '@theme/_lib/components/kb-main-layout/kb-main-layout';

const AgencyLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	return <KbMainLayout>{children}</KbMainLayout>;
};

export default AgencyLayout;
