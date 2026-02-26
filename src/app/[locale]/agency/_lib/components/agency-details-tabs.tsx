import {Box, Flex, Text} from '@mantine/core';
import React from 'react';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {TABS_DETAILS} from '@agency/_lib/constants/constant';
import {useScreen} from '@bloovo/web-core/hooks';

export const AgencyDetailsTabs = ({
	handleChangeTab
}: {
	handleChangeTab: ({value}: {value: string}) => void;
}): React.ReactNode => {
	const {isMediumScreen} = useScreen();

	return (
		<>
			<Box display={{md: 'block', base: 'none'}}>
				<KbBackWithTitle title={'Details'} withBack route={AGENCY_ROUTES.AGENCY_LIST} />
			</Box>
			<Flex w="100%" justify="space-between" align="center" display={{base: 'block', md: 'none'}}>
				<Text fw={700} fz={{base: 'md', sm: '18'}} mb={0}>
					Details
				</Text>
			</Flex>
			<KbTabs
				tabs={TABS_DETAILS}
				tabSchema={{
					bg: 'white',
					p: 'md',
					style: {
						borderInlineEnd: '1px solid #eeeeee'
					}
				}}
				tabsWrapperSchema={{
					orientation: isMediumScreen ? 'vertical' : 'horizontal',
					w: '100%',
					bdrs: 'lg',
					bgRadius: true
				}}
				onTabChange={(value) => handleChangeTab({value})}
				activeTab={'/shared-jobs'}
				tabListSchema={{
					grow: true,
					w: '100%'
				}}
			/>
		</>
	);
};
