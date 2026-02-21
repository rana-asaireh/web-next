'use client';

import {ReactNode} from 'react';
import {Card, Divider, Flex, SimpleGrid, Stack, Text, Title} from '@mantine/core';
import {ICompanyItemProps} from '@graduates/_lib/models/company.interface';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import CourseContactDetailsItem from '../course-contact-details-item/course-contact-details-item';

const CompanyItem = ({company, onEdit, onDelete}: ICompanyItemProps): ReactNode => {
	const t = useTranslations('company');
	const {
		contactPerson: {name: contactName, title, phoneNumber, email},
		name,
		cr_number,
		country,
		city,
		sector
	} = company ?? {};

	const contactFields = [
		{
			label: t('contact_person_name'),
			value: contactName
		},
		{
			label: t('title'),
			value: title
		},
		{
			label: t('phone_number'),
			value: phoneNumber
		},
		{
			label: t('email_id'),
			value: email
		}
	]; //TODO: to be removed on api integration

	return (
		<Card radius="md" px={0}>
			<Stack>
				<Flex justify="space-between" align="center" px="md">
					<Title order={6} c={LAYOUT_COLORS.BLACK}>
						{name}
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
				<SimpleGrid cols={1} spacing="sm" px="md">
					<Stack gap="0">
						<Title order={6} fz="md" fw={500} c={LAYOUT_COLORS.BLACK}>
							{t('cr_number')}
						</Title>
						<Text c="gray.7">{cr_number}</Text>
					</Stack>
					<Stack gap="0">
						<Title order={6} fz="md" fw={500} c={LAYOUT_COLORS.BLACK}>
							{t('country')}
						</Title>
						<Text c="gray.7">{country}</Text>
					</Stack>
					<Stack gap="0">
						<Title order={6} fz="md" fw={500} c={LAYOUT_COLORS.BLACK}>
							{t('city')}
						</Title>
						<Text c="gray.7">{city}</Text>
					</Stack>
					<Stack gap="0">
						<Title order={6} fz="md" fw={500} c={LAYOUT_COLORS.BLACK}>
							{t('sector')}
						</Title>
						<Text c="gray.7">{sector}</Text>
					</Stack>
				</SimpleGrid>
				<Stack px="md">
					<Title order={6} c={LAYOUT_COLORS.BLACK}>
						{t('contact_person_details')}
					</Title>
					<Divider />
					<SimpleGrid cols={{base: 1, sm: 2, lg: 4}}>
						{contactFields.map(({label, value}, index) => (
							<CourseContactDetailsItem key={index} label={label} value={value} />
						))}
					</SimpleGrid>
				</Stack>
			</Stack>
		</Card>
	);
};

export default CompanyItem;
