'use client';

import {ReactNode} from 'react';
import {Card, Divider, Flex, SimpleGrid, Stack, Title} from '@mantine/core';
import CompanyInfoItem from '@locale/company/_lib/components/company-info-item';
import {ICompanyItemProps} from '@company/_lib/models/company.interface';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {useLocale, useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import KbPillInfoItem from '@core-adapter/_lib/components/kb-pill-info-item/kb-pill-info-item';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {getCompanyContactFields} from '@company/_lib/utils/company';
import {COMPANIES_PERMISSIONS} from '@company/_lib/permissions/company.permissions';

const CompanyItem = ({company, onEdit, onClickDeleteOrRestore}: ICompanyItemProps): ReactNode => {
	const t = useTranslations('companies');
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
				<Stack gap="sm" px="md">
					<CompanyInfoItem label={t('cr_number')} value={cr_number ?? t('not_found')} />
					<CompanyInfoItem
						label={t('country')}
						value={
							!!country
								? getFieldTranslation({field: country, locale, translationKey: 'job_post'})
								: t('not_found')
						}
					/>
					<CompanyInfoItem
						label={t('city')}
						value={
							!!city
								? getFieldTranslation({field: city, locale, translationKey: 'job_post'})
								: t('not_found')
						}
					/>
					<CompanyInfoItem
						label={t('sector')}
						value={
							!!sector
								? getFieldTranslation({field: sector, locale, translationKey: 'job_post'})
								: t('not_found')
						}
					/>
				</Stack>
				<Stack px="md">
					<Title order={6} c={LAYOUT_COLORS.BLACK}>
						{t('contact_person_details')}
					</Title>
					<Divider />
					<SimpleGrid cols={{base: 1, sm: 2, lg: 4}}>
						{contactFields.map(({label, value}) => (
							<KbPillInfoItem key={label} label={label} value={value} />
						))}
					</SimpleGrid>
				</Stack>
			</Stack>
		</Card>
	);
};

export default CompanyItem;
