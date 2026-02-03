'use client';

import React from 'react';
import {Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IKbTab} from '@bloovo/web-core/ui';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {
	BENEFIT_TYPE_CARDS,
	BENEFIT_TYPE_TABS,
	DEFAULT_BENEFIT_TAB
} from '@settings/_lib/constants/benefits-and-deductions.constant';
import {IBenefitsCategorized} from '@settings/_lib/models/benefits-and-deductions.interface';
import BenefitsAndDeductionsTabsWrapper from './benefits-and-deductions-tabs-wrapper';
import {BenefitsAndDeductionsListTab} from './benefits-and-deductions-list-tab';

/**
 * Tabs section component for Benefits and Deductions card
 * Displays benefits categorized by type: Free Text, Amount, Combined, Percentage
 */
export const BenefitsAndDeductionsCardTabsSection = ({
	benefits
}: {
	benefits: IBenefitsCategorized;
}): React.ReactElement => {
	const t = useTranslations('benefits_and_deductions');

	const getTabContent = (type: string) => {
		const CardComponent = BENEFIT_TYPE_CARDS[type as keyof typeof BENEFIT_TYPE_CARDS];

		return (
			<BenefitsAndDeductionsListTab
				benefits={benefits[type as keyof IBenefitsCategorized]}
				benefitType={type}
				renderCard={(benefit) => <CardComponent benefit={benefit} />}
			/>
		);
	};

	const tabs: IKbTab[] = BENEFIT_TYPE_TABS.map((tabKey) => ({
		value: tabKey,
		label: t(tabKey),
		component: getTabContent(tabKey)
	}));

	return (
		<Stack gap="sm">
			<Text fw={500}>{t('benefits_and_deductions')}</Text>
			<BenefitsAndDeductionsTabsWrapper>
				<KbTabs
					tabsWrapperSchema={{fw: 'normal'}}
					tabSchema={{p: 'md'}}
					tabs={tabs}
					activeTab={DEFAULT_BENEFIT_TAB}
				/>
			</BenefitsAndDeductionsTabsWrapper>
		</Stack>
	);
};
