'use client';

import {ReactNode} from 'react';
import {Card, Divider, Flex, SimpleGrid, Stack, Text, Title} from '@mantine/core';
import {ICompanyItemProps} from '../../models/company.interface';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import CourseContactDetailsItem from '../course-contact-details-item/course-contact-details-item';

const CompanyItem = ({company, onEdit, onDelete}: ICompanyItemProps): ReactNode => {
	const t = useTranslations('company');

	const contactFields = [
		{
			label: t('contact_person_name'),
			value: company.contactPerson.name
		},
		{
			label: t('title'),
			value: company.contactPerson.title
		},
		{
			label: t('phone_number'),
			value: company.contactPerson.phoneNumber
		},
		{
			label: t('email_id'),
			value: company.contactPerson.email
		}
	]; //TODO: to be removed on api integration

	return (
		<Card radius="md" px={0}>
			<Stack>
				<Flex justify="space-between" align="center" px="md">
					<Title order={6} c={LAYOUT_COLORS.BLACK}>
						{company.name}
					</Title>
					<KbListSecondaryCardActions
						item={{
							...company,
							canDeleted: true,
							canEdit: true
						}}
						actionsModalSchema={{
							submitLabel: t('submit')
						}}
						t={t}
						requiredPermissions={{add: [], deleteRestore: [], edit: []}}
						onClickEditButton={async () => onEdit(company)}
						onClickDeleteButton={async () => onDelete(company)}
					/>
				</Flex>
				<Divider />
				<SimpleGrid cols={{base: 1, sm: 2, md: 4}} spacing="sm" px="md">
					<Stack gap="0">
						<Title order={6} fz="md" fw={500} c={LAYOUT_COLORS.BLACK}>
							{t('cr_number')}
						</Title>
						<Text c="gray.7">{company.cr_number}</Text>
					</Stack>
					<Stack gap="0">
						<Title order={6} fz="md" fw={500} c={LAYOUT_COLORS.BLACK}>
							{t('country')}
						</Title>
						<Text c="gray.7">{company.country}</Text>
					</Stack>
					<Stack gap="0">
						<Title order={6} fz="md" fw={500} c={LAYOUT_COLORS.BLACK}>
							{t('city')}
						</Title>
						<Text c="gray.7">{company.city}</Text>
					</Stack>
					<Stack gap="0">
						<Title order={6} fz="md" fw={500} c={LAYOUT_COLORS.BLACK}>
							{t('sector')}
						</Title>
						<Text c="gray.7">{company.sector}</Text>
					</Stack>
				</SimpleGrid>
				<Stack px="md">
					<Title order={6} c={LAYOUT_COLORS.BLACK}>
						{t('contact_person_details')}
					</Title>
					<Divider />
					<SimpleGrid cols={{base: 1, sm: 2, md: 4}}>
						{contactFields.map((field) => (
							<CourseContactDetailsItem key={field.label} label={field.label} value={field.value} />
						))}
					</SimpleGrid>
				</Stack>
			</Stack>
		</Card>
	);
};

export default CompanyItem;
