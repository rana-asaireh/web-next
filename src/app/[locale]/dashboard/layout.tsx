import {ReactNode} from 'react';
import {Stack} from '@mantine/core';
import DashboardTabs from '@locale/dashboard/_lib/components/dashboard-tabs/dashboard-tabs';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';

const DashboardLayout = ({children}: {children: ReactNode}): ReactNode => {
	return (
		<KbProtectedMainLayout>
			<Stack gap="xl">
				<DashboardTabs />
				{children}
			</Stack>
		</KbProtectedMainLayout>
	);
};

export default DashboardLayout;
