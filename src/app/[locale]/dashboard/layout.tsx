import {ReactNode} from 'react';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';

const DashboardLayout = ({children}: {children: ReactNode}): ReactNode => {
	return <KbProtectedMainLayout>{children}</KbProtectedMainLayout>;
};

export default DashboardLayout;
