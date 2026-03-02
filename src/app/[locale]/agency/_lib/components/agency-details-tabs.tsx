import {Box, Flex, Text} from '@mantine/core';
import React from 'react';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {useScreen} from '@bloovo/web-core/hooks';
import {useTranslations} from 'next-intl';
import {IKbTab} from '@bloovo/web-core/ui';

export const AgencyDetailsTabs = ({
	handleChangeTab,
	agencyTabs
}: {
	handleChangeTab: ({value}: {value: string}) => void;
	agencyTabs: IKbTab[];
}): React.ReactNode => {
	const {isMediumScreen} = useScreen();
	const t = useTranslations('agency');

	return (
		<>
			<Box display={{md: 'block', base: 'none'}}>
				<KbBackWithTitle title={t('details')} withBack route={AGENCY_ROUTES.AGENCY_LIST} />
			</Box>
			<Flex w="100%" justify="space-between" align="center" display={{base: 'block', md: 'none'}}>
				<Text fw={700} fz={{base: 'md', sm: '18'}} mb={0}>
					{t('details')}
				</Text>
			</Flex>
			<KbTabs
				tabs={agencyTabs}
				tabSchema={{
					bg: '#ffffff',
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
