'use client';

import React from 'react';
import {Box, Stack, Title} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useTranslations, useLocale} from 'next-intl';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbInputsRenderer, KbButton} from '@bloovo/web-core/ui';
import {formatDateByPattern} from '@bloovo/web-core/utils';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {useUpdateEmployerProfile} from '@users/_lib/hooks/account-settings/use-update-employer-profile';
import {getUpdateEmployerProfileSchema} from '@users/_lib/utils/account-settings/update-employer-profile-schema';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {IUpdateEmployerProfilePayload} from '@users/_lib/models/account-settings.interface';
import dayjs from 'dayjs';

export const UpdateEmployerProfile = (): React.ReactNode => {
	const t = useTranslations('others');
	const tFields = useTranslations('fields_list');
	const locale = useLocale();
	const {userFullData} = useCurrentUserContext();
	const adminData = userFullData as IAdminUserData;

	const sections = getUpdateEmployerProfileSchema({t, tFields, locale: locale.toUpperCase()});
	const allFields = sections.flatMap((section) => section.fields);

	// Map data from adminData to match field names in schema
	// Based on fillFormData from master-web update-profile.component.ts
	const getDefaultValues = () => {
		if (!adminData) return {};
		const userData = adminData;
		const employerInfoUnknown = userData?.employer_info as unknown as Record<string, unknown> | undefined;
		const employerCompany = employerInfoUnknown?.employer_company as Record<string, unknown> | undefined;
		const employerInfo = (employerInfoUnknown || {}) as Record<string, unknown>;

		const motherCompanyLocation = employerCompany?.mother_company_location as
			| {mother_company_country?: unknown; mother_company_city?: unknown}
			| undefined;
		const employerInfoMotherLocation = employerInfo?.mother_company_location as
			| {mother_company_country?: unknown; mother_company_city?: unknown}
			| undefined;

		// Extract IDs from Item objects (country, city, sector) or use direct values
		const getItemId = (item: unknown): unknown => {
			if (!item) return null;
			if (typeof item === 'object' && item !== null && '_id' in item) {
				return (item as {_id: unknown})._id;
			}

			return item;
		};

		return {
			company_name: (employerCompany?.name as string) || '',
			company_country: getItemId(employerCompany?.country) || getItemId(employerInfo?.company_country) || null,
			company_city: getItemId(employerCompany?.city) || getItemId(employerInfo?.company_city) || null,
			company_sector: getItemId(employerCompany?.sector) || getItemId(employerInfo?.company_sector) || null,
			establishment_date:
				employerCompany?.establishment_date || employerInfo?.establishment_date
					? dayjs(
							(employerCompany?.establishment_date || employerInfo?.establishment_date) as string | Date
						).toDate()
					: null,
			company_type: getItemId(employerCompany?.type) || getItemId(employerInfo?.company_type) || null,
			company_classification:
				getItemId(employerCompany?.classification) || getItemId(employerInfo?.company_classification) || null,
			company_size: getItemId(employerCompany?.size) || getItemId(employerInfo?.company_size) || null,
			cr_number: (employerCompany?.cr_number as string) || (employerInfo?.cr_number as string) || '',
			website_url: (employerCompany?.website_url as string) || (employerInfo?.website_url as string) || '',
			mother_company_country:
				getItemId(motherCompanyLocation?.mother_company_country) ||
				getItemId(employerInfoMotherLocation?.mother_company_country) ||
				null,
			mother_company_city:
				getItemId(motherCompanyLocation?.mother_company_city) ||
				getItemId(employerInfoMotherLocation?.mother_company_city) ||
				null,
			first_name: userData.first_name || '',
			last_name: userData.last_name || '',
			phone_number: userData.phone_number || '',
			address_line_1: (employerInfo?.address_line_1 as string) || '',
			address_line_2: (employerInfo?.address_line_2 as string) || '',
			p_o_box: (employerInfo?.p_o_box as string) || '',
			company_email:
				(employerCompany?.email as string) || (employerInfo?.company_email as string) || userData.email || '',
			email: userData.email || '',
			profile_picture:
				(employerCompany?.profile_picture as string) || (employerInfo?.profile_picture as string) || '',
			cover_picture: (employerCompany?.cover_picture as string) || (employerInfo?.cover_picture as string) || ''
		};
	};

	const defaultValues = getDefaultValues();

	const methods = useZodForm({
		inputSchema: allFields,
		defaultValues: defaultValues as Record<string, unknown>,
		validateDependencyFields: true
	});

	const {handleUpdateProfile, loading} = useUpdateEmployerProfile({
		t,
		userFullData: userFullData!
	});

	const onSubmit = async (data: Record<string, unknown>) => {
		const formattedData = {...data} as unknown as IUpdateEmployerProfilePayload;
		// Format establishment_date to YYYY-MM-DD
		if (formattedData.establishment_date) {
			formattedData.establishment_date = formatDateByPattern({
				date: formattedData.establishment_date as Date | string,
				pattern: 'YYYY-MM-DD'
			});
		}
		// Format mother_company_location as composite field
		if (formattedData.mother_company_country || formattedData.mother_company_city) {
			formattedData.mother_company_location = {
				mother_company_country: formattedData.mother_company_country,
				mother_company_city: formattedData.mother_company_city
			};
			delete formattedData.mother_company_country;
			delete formattedData.mother_company_city;
		}

		try {
			await handleUpdateProfile(formattedData);
		} catch {
			// Error is already handled by setErrors in the hook
		}
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
				<Stack gap="xl">
					{sections.map((section, index) => (
						<Box key={index}>
							{section.title && (
								<Title order={3} fz="md" mb="md" fw={600}>
									{section.title}
								</Title>
							)}
							<Box
								p={
									section.fields.some(
										(field) =>
											field.name === 'mother_company_country' ||
											field.name === 'mother_company_city'
									)
										? 'lg'
										: undefined
								}
								style={{
									display: 'grid',
									gridTemplateColumns: 'repeat(12, 1fr)',
									gap: '2rem',
									backgroundColor: section.fields.some(
										(field) =>
											field.name === 'mother_company_country' ||
											field.name === 'mother_company_city'
									)
										? 'var(--mantine-color-gray-0)'
										: undefined,
									borderRadius: section.fields.some(
										(field) =>
											field.name === 'mother_company_country' ||
											field.name === 'mother_company_city'
									)
										? 'var(--mantine-radius-lg)'
										: undefined
								}}
							>
								{section.fields.map((field) => {
									return (
										<Box
											key={field.name}
											style={{
												gridColumn: `span ${
													typeof field.columnsSpan === 'object' &&
													field.columnsSpan !== null &&
													'lg' in field.columnsSpan
														? (field.columnsSpan as {lg: number}).lg
														: typeof field.columnsSpan === 'number'
															? field.columnsSpan
															: 12
												}`
											}}
										>
											<KbInputsRenderer inputSchema={field} />
										</Box>
									);
								})}
							</Box>
						</Box>
					))}
					<Box display="flex" style={{justifyContent: 'flex-end'}}>
						<KbButton
							schema={{
								label: t('update'),
								type: 'submit',
								size: 'lg',
								fullWidth: false,
								loading,
								disabled: loading
							}}
						/>
					</Box>
				</Stack>
			</form>
		</FormProvider>
	);
};

export default UpdateEmployerProfile;
