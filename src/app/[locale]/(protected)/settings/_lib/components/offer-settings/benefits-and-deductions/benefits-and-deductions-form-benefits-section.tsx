'use client';

import React from 'react';
import {Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IKbTab} from '@bloovo/web-core/ui';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {
	BENEFIT_TYPE_FORM_COMPONENTS,
	DEFAULT_BENEFIT_TAB
} from '@settings/_lib/constants/benefits-and-deductions.constant';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {getVisibleBenefitTabs} from '@settings/_lib/utils/benefits-and-deductions';

export const BenefitsAndDeductionsFormBenefitsSection = ({
	submitButton
}: {
	submitButton: React.ReactElement;
}): React.ReactElement => {
	const t = useTranslations('benefits_and_deductions');
	const {userFullData: user} = useCurrentUserContext();
	const tabs: IKbTab[] = getVisibleBenefitTabs(user).map((tabKey) => {
		const Component = BENEFIT_TYPE_FORM_COMPONENTS[tabKey as keyof typeof BENEFIT_TYPE_FORM_COMPONENTS];

		return {
			value: tabKey,
			label: t(tabKey),
			component: <Component submitButton={submitButton} />
		};
	});

	return (
		<Stack gap="sm">
			<Text fw="bold">{t('add_benefits_list')}</Text>
			<KbTabs
				tabsWrapperSchema={{fw: 'normal', bgType: 'light', bgRadius: true}}
				tabSchema={{px: 'md', py: 'lg'}}
				tabs={tabs}
				activeTab={DEFAULT_BENEFIT_TAB}
			/>
		</Stack>
	);
};
