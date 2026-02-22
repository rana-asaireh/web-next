'use client';

import {ReactNode} from 'react';
import {Card, Divider, Flex, SimpleGrid, Stack, Text, Title} from '@mantine/core';
import {ICompanyItemProps} from '@graduates/_lib/models/company.interface';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {useLocale, useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import KbPillInfoItem from '@core-adapter/_lib/components/kb-pill-info-item/kb-pill-info-item';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {getCompanyContactFields} from '@graduates/_lib/utils/company';
import {COMPANIES_PERMISSIONS} from '@graduates/_lib/permissions/graduates.permissions';

const CompanyItem = ({company, onEdit, onClickDeleteOrRestore}: ICompanyItemProps): ReactNode => {
	const t = useTranslations('company');
	const locale = useLocale() as LANGUAGES_ABBREVIATION;
	const {company_name, cr_number, country, city, sector, deleted} = company ?? {};
	const contactFields = getCompanyContactFields({company, t});

	return (
		<Card radius="md" px={0}>
			<Stack>
				<Flex justify="space-between" align="center" px="md">
					<Title order={6} c={LAYOUT_COLORS.BLACK}>
						{company_name}
					</Title>
					<KbListSecondaryCardActions
						item={{
							...company,
							canDeleted: !deleted,
							canRestore: !!deleted,
							canEdit: true
						}}
						itemTitle={company_name}
						actionsModalSchema={{
							submitLabel: t('submit')
						}}
						t={t}
						requiredPermissions={{
							add: [],
							deleteRestore: COMPANIES_PERMISSIONS.canDeleteCompany().requiredPermissions ?? [],
							edit: COMPANIES_PERMISSIONS.canUpdateCompany().requiredPermissions ?? []
						}}
						onClickEditButton={async () => onEdit(company)}
						onClickDeleteButton={async ({actionType}) => onClickDeleteOrRestore({actionType, company})}
					/>
				</Flex>
				<Divider />
				<SimpleGrid cols={1} spacing="sm" px="md">
					<Stack gap="0">
						<Title order={6} fz="md" fw={500} c={LAYOUT_COLORS.BLACK}>
							{t('cr_number')}
						</Title>
						<Text c="gray.7">{cr_number ?? t('not_found')}</Text>
					</Stack>
					<Stack gap="0">
						<Title order={6} fz="md" fw={500} c={LAYOUT_COLORS.BLACK}>
							{t('country')}
						</Title>
						<Text c="gray.7">
							{!!country
								? getFieldTranslation({field: country, locale, translationKey: 'job_post'})
								: t('not_found')}
						</Text>
					</Stack>
					<Stack gap="0">
						<Title order={6} fz="md" fw={500} c={LAYOUT_COLORS.BLACK}>
							{t('city')}
						</Title>
						<Text c="gray.7">
							{!!city
								? getFieldTranslation({field: city, locale, translationKey: 'job_post'})
								: t('not_found')}
						</Text>
					</Stack>
					<Stack gap="0">
						<Title order={6} fz="md" fw={500} c={LAYOUT_COLORS.BLACK}>
							{t('sector')}
						</Title>
						<Text c="gray.7">
							{!!sector
								? getFieldTranslation({field: sector, locale, translationKey: 'job_post'})
								: t('not_found')}
						</Text>
					</Stack>
				</SimpleGrid>
				<Stack px="md">
					<Title order={6} c={LAYOUT_COLORS.BLACK}>
						{t('contact_person_details')}
					</Title>
					<Divider />
					<SimpleGrid cols={{base: 1, sm: 2, lg: 4}}>
						{contactFields.map(({label, value}, index) => (
							<KbPillInfoItem key={index} label={label} value={value} />
						))}
					</SimpleGrid>
				</Stack>
			</Stack>
		</Card>
	);
};

export default CompanyItem;
