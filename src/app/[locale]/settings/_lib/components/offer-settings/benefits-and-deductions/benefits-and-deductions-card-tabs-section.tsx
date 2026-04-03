'use client';

import React from 'react';
import {SimpleGrid, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IKbTab} from '@bloovo/web-core/ui';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {BENEFIT_TYPE_CARDS, DEFAULT_BENEFIT_TAB} from '@settings/_lib/constants/benefits-and-deductions.constant';
import {IBenefitsCategorized} from '@settings/_lib/models/benefits-and-deductions.interface';
import BenefitsAndDeductionsCardTabNoBenefitAdded from './benefits-and-deductions-card-tab-no-benefit-added';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {getVisibleBenefitTabs} from '@settings/_lib/utils/benefits-and-deductions';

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
	const {userFullData: user} = useCurrentUserContext();

	const getTabContent = (type: string) => {
		const CardComponent = BENEFIT_TYPE_CARDS[type as keyof typeof BENEFIT_TYPE_CARDS];
		const benefitType = type as keyof typeof BENEFIT_TYPE_CARDS;
		const benefitsOfType = benefits[benefitType] || [];

		return !benefitsOfType?.length ? (
			<BenefitsAndDeductionsCardTabNoBenefitAdded benefitType={benefitType} />
		) : (
			<SimpleGrid cols={{base: 1, md: 2}} spacing="md" mt="md">
				{benefitsOfType.map((benefit) => (
					<React.Fragment key={benefit._id}>
						<CardComponent benefit={benefit} />
					</React.Fragment>
				))}
			</SimpleGrid>
		);
	};

	const tabs: IKbTab[] = getVisibleBenefitTabs(user).map((tabKey) => ({
		value: tabKey,
		label: t(tabKey),
		component: getTabContent(tabKey)
	}));

	return (
		<Stack gap="sm">
			<Text fw={500}>{t('benefits_and_deductions')}</Text>
			<KbTabs
				tabsWrapperSchema={{fw: 'normal', bgType: 'light', bgRadius: true}}
				tabSchema={{p: 'md'}}
				tabs={tabs}
				activeTab={DEFAULT_BENEFIT_TAB}
			/>
		</Stack>
	);
};
