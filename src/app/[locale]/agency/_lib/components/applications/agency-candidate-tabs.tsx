import {Divider} from '@mantine/core';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {useAgencyCandidateTabs} from '@agency/_lib/hooks/uploaded-job-applications/use-agency-candidate-tabs';

export const AgencyCandidateTabs = (): React.ReactNode => {
	const {uploadedJobAgentCandidatesTabs, handleChangeTab, isAgencyCandidateProtectedWorkFlow, activeTab} =
		useAgencyCandidateTabs();

	if (!isAgencyCandidateProtectedWorkFlow) return null;

	return (
		<>
			<Divider my={'md'} />
			<KbTabs
				tabs={uploadedJobAgentCandidatesTabs}
				tabSchema={{
					bg: '#ffffff',
					p: 'md',
					mt: {base: 'none', md: 'xs'},
					style: {
						borderInlineEnd: '1px solid #eeeeee'
					}
				}}
				tabsWrapperSchema={{
					w: '100%',
					bdrs: 'lg',
					bgRadius: true,
					fw: 300
				}}
				onTabChange={(value) => handleChangeTab({value})}
				activeTab={activeTab}
				tabListSchema={{
					grow: true,
					w: '100%',
					mb: 'md'
				}}
			/>
		</>
	);
};
