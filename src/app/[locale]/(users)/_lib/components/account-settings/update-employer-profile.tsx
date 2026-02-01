'use client';

import React, {useMemo} from 'react';
import {Box, Stack, Title, Divider} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbInputsRenderer, KbButton} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {useUpdateEmployerProfile} from '@users/_lib/hooks/account-settings/use-update-employer-profile';
import {getUpdateEmployerProfileSchema} from '@users/_lib/utils/account-settings/update-employer-profile-schema';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';

export const UpdateEmployerProfile = (): React.ReactNode => {
	const t = useTranslations();
	const {userFullData} = useCurrentUserContext();
	const adminData = userFullData as IAdminUserData;
	const sections = useMemo(() => getUpdateEmployerProfileSchema({t}), [t]);
	// Flatten all fields from sections for the form schema
	const allFields = useMemo(() => sections.flatMap((section) => section.fields), [sections]);
	const defaultValues = useMemo(() => {
		if (!adminData) return {};
		// Map data from adminData to match field names in schema
		// Based on valuePath in update-employer-profile-schema.ts
		const employer = adminData.employer_info || adminData;
		const employerData = employer as unknown as Record<string, unknown> & {
			translations?: {
				EN?: {companyName?: string; aboutCompany?: string};
				AR?: {companyName?: string; aboutCompany?: string};
			};
			country?: unknown;
			city?: unknown;
			sector?: unknown;
			companyType?: unknown;
			numberOfEmployees?: unknown;
			crNumber?: string;
			companyEmail?: string;
			website?: string;
			contactInfo?: {
				firstNameOfContactPerson?: string;
				lastNameOfContactPerson?: string;
				phoneNumber?: string;
				addressLine1?: string;
				addressLine2?: string;
				poBox?: string;
			};
			companyLogo?: string;
			coverPicture?: string;
		};
		const translations = employerData.translations || {};

		return {
			companyNameEn: translations.EN?.companyName || '',
			companyNameAr: translations.AR?.companyName || '',
			email: adminData.email || '',
			country: employerData.country || null,
			city: employerData.city || null,
			sector: employerData.sector || null,
			companyType: employerData.companyType || null,
			numberOfEmployees: employerData.numberOfEmployees || null,
			crNumber: employerData.crNumber || '',
			companyEmail: employerData.companyEmail || adminData.email || '',
			website: employerData.website || '',
			firstNameOfContactPerson: employerData.contactInfo?.firstNameOfContactPerson || adminData.first_name || '',
			lastNameOfContactPerson: employerData.contactInfo?.lastNameOfContactPerson || adminData.last_name || '',
			phoneNumber: employerData.contactInfo?.phoneNumber || adminData.phone_number || '',
			addressLine1: employerData.contactInfo?.addressLine1 || '',
			addressLine2: employerData.contactInfo?.addressLine2 || '',
			poBox: employerData.contactInfo?.poBox || '',
			aboutCompanyEn: translations.EN?.aboutCompany || '',
			aboutCompanyAr: translations.AR?.aboutCompany || '',
			companyLogo: employerData.companyLogo || '',
			coverPicture: employerData.coverPicture || ''
		};
	}, [adminData]);

	const methods = useZodForm({
		inputSchema: allFields,
		defaultValues: defaultValues as Record<string, unknown>,
		validateDependencyFields: true
	});
	const {handleUpdateProfile, loading} = useUpdateEmployerProfile({
		t,
		userFullData
	});
	const onSubmit = async (data: Record<string, unknown>) => {
		await handleUpdateProfile(data);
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
							<Box style={{display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1rem'}}>
								{section.fields.map((field) => (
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
								))}
							</Box>
							{index < sections.length - 1 && <Divider my="xl" variant="dashed" />}
						</Box>
					))}
					<Box mt="xl" display="flex" style={{justifyContent: 'flex-end'}}>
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
