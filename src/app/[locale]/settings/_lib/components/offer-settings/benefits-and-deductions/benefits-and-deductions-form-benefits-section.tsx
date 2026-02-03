'use client';

import React from 'react';
import {Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IKbTab} from '@bloovo/web-core/ui';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {
	BENEFIT_TYPE_COMPONENTS,
	BENEFIT_TYPE_TABS,
	DEFAULT_BENEFIT_TAB
} from '@settings/_lib/constants/benefits-and-deductions.constant';
import BenefitsAndDeductionsTabsWrapper from './benefits-and-deductions-tabs-wrapper';

export const BenefitsAndDeductionsFormBenefitsSection = ({
	submitButton
}: {
	submitButton: React.ReactElement;
}): React.ReactElement => {
	const t = useTranslations('benefits_and_deductions');
	const getTabContent = (type: string) => {
		const Component = BENEFIT_TYPE_COMPONENTS[type as keyof typeof BENEFIT_TYPE_COMPONENTS];

		return <Component submitButton={submitButton} />;
	};

	const tabs: IKbTab[] = BENEFIT_TYPE_TABS.map((tabKey) => ({
		value: tabKey,
		label: t(tabKey),
		component: getTabContent(tabKey)
	}));

	return (
		<Stack gap="sm">
			<Text fw="bold">{t('add_benefits_list')}</Text>
			<BenefitsAndDeductionsTabsWrapper>
				<KbTabs
					tabsWrapperSchema={{fw: 'normal'}}
					tabSchema={{px: 'md', py: 'lg'}}
					tabs={tabs}
					activeTab={DEFAULT_BENEFIT_TAB}
				/>
			</BenefitsAndDeductionsTabsWrapper>
		</Stack>
	);
};
