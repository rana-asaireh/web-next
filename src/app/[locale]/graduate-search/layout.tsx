'use client';

import React from 'react';
import KbProtectedBaseLayout from '@theme/_lib/components/kb-main-layout/kb-protected-base-layout';

const CareerFairEventLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	return <KbProtectedBaseLayout>{children}</KbProtectedBaseLayout>;
};

export default CareerFairEventLayout;
