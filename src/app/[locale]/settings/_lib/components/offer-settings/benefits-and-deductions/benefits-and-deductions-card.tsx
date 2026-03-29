'use client';

import React from 'react';
import {Flex, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {BENEFITS_AND_DEDUCTIONS_PERMISSIONS} from '@settings/_lib/permissions/settings.benefits-and-deductions.permissions';
import {
	IBenefitItemSalaryScaleUnit,
	IBenefitsAndDeductionsCardProps
} from '@settings/_lib/models/benefits-and-deductions.interface';
import {BenefitsAndDeductionsCardLevelsSection} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-card-levels-section';
import {BenefitsAndDeductionsCardTabsSection} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-card-tabs-section';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useBenefitsAndDeductionsCard} from '@settings/_lib/hooks/offer-settings/benefits-and-deductions/use-benefits-and-deductions-card';
import {useBenefitsAndDeductionsActions} from '@settings/_lib/hooks/offer-settings/benefits-and-deductions/use-benefits-and-deductions-actions';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {BenefitsAndDeductionsListItemCopyAction} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-list-item-copy-action';

export const BenefitsAndDeductionsCard = ({benefitItem}: IBenefitsAndDeductionsCardProps): React.ReactElement => {
	const t = useTranslations('benefits_and_deductions');
	const {handleNavigateToEdit, handleDeleteOrRestore} = useBenefitsAndDeductionsActions();
	const {userFullData: user} = useCurrentUserContext();
	const {name, salary_scale_units, benefits, deleted} = benefitItem;
	const {location, nationalities} = useBenefitsAndDeductionsCard({benefitItem});
	const salaryScaleUnits = salary_scale_units as IBenefitItemSalaryScaleUnit[];
	const hasSalaryScaleLevels = !!salaryScaleUnits.length;
	const actionsPermissionsConfig = {
		add: [],
		edit: BENEFITS_AND_DEDUCTIONS_PERMISSIONS.canUpdateBenefitsAndDeductionsPage({user}).requiredPermissions || [],
		deleteRestore: BENEFITS_AND_DEDUCTIONS_PERMISSIONS.canDeleteBenefitsAndDeductions().requiredPermissions || []
	};
	const basicInfo = [
		{label: 'name', value: name},
		{label: 'project_location', value: location},
		{label: 'candidate_nationality', value: nationalities}
	];
	const canCopyBenefit = BENEFITS_AND_DEDUCTIONS_PERMISSIONS.canCreateBenefitsAndDeductionsPage({user}).isVisible;

	return (
		<KbListPrimaryCard>
			<Stack gap="md">
				<Flex justify="space-between" align="flex-start" gap="md">
					<Stack gap="md">
						{basicInfo.map(({label, value}, index) => (
							<Stack gap="xs" key={`${label}-${index}`}>
								<Text fw={500}>{t(label)}:</Text>
								<Text c={LAYOUT_COLORS.SUB_HEADING}>{value}</Text>
							</Stack>
						))}
					</Stack>
					<Flex gap="md" align="center" wrap="nowrap">
						{deleted && <Text c="danger">{t('deleted')}</Text>}
						<KbListSecondaryCardActions
							requiredPermissions={actionsPermissionsConfig}
							item={{
								...benefitItem,
								canDeleted: !deleted,
								canRestore: deleted
							}}
							t={t}
							itemTitle={name}
							onClickDeleteButton={handleDeleteOrRestore}
							onClickEditButton={handleNavigateToEdit}
							{...(!deleted &&
								canCopyBenefit && {
									extraActions: <BenefitsAndDeductionsListItemCopyAction benefitItem={benefitItem} />
								})}
						/>
					</Flex>
				</Flex>

				{hasSalaryScaleLevels && <BenefitsAndDeductionsCardLevelsSection salaryScaleUnits={salaryScaleUnits} />}

				{benefits && <BenefitsAndDeductionsCardTabsSection benefits={benefits} />}
			</Stack>
		</KbListPrimaryCard>
	);
};
