'use client';

import React, {ReactNode, useEffect} from 'react';
import {Box, Card, Grid, GridCol, Text} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {
	getAllInputSchema,
	getEditProfileInputSchema,
	getSocialMediaInputSchema
} from '@employer/_lib/utils/edit-profile-schema';
import {FieldValues, FormProvider} from 'react-hook-form';
import useSubmitEditProfile from '@users/_lib/hooks/use-submit-edit-profile';
import {ROUTES} from '@auth/_lib/constants/constants';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {IEmployer} from '@users/_lib/models/employer-profile.interface';
import EmployerMainEditInputsProfileForm from '@users/_lib/components/employer/edit-profile/employer-main-edit-inputs-profile-form/employer-main-edit-inputs-profile-form';
import {UserType} from '@users/_lib/models/user.type';
import {handleFormErrors} from '@bloovo/web-core/error';
import {LOOKUP_TYPES, useFileUpload} from '@bloovo/web-core/inputs';
import {KbButton, KbBlockquoteMessage} from '@bloovo/web-core/ui';
import {formatFormDefaultValues} from '@bloovo/web-core/utils';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import useUserLookupType from '@core-adapter/_lib/hooks/use-lookup-type';
import useCompanyData from '@users/_lib/hooks/use-company-data';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {KbLink} from '@/app/[locale]/(core-adapter)/_lib/components/kb-link/kb-link';

const EditProfile = (): ReactNode => {
	const t = useTranslations('employer');
	const {lookupType} = useUserLookupType();
	const schemas = getEditProfileInputSchema({t, lookupType});
	const socialMediaFormSchema = getSocialMediaInputSchema({t});
	const inputSchema = getAllInputSchema({schemas, socialMediaFormSchema});
	const {generateTranslatedCompanyData} = useCompanyData();
	const {
		submitEditProfile,
		loading,
		error: errorSubmitEditProfile
	} = useSubmitEditProfile();

	const methods = useZodForm({
		inputSchema: inputSchema
	});
	const {data, error} = useKbFetch<IEmployer>({
		url: API_LINKS.GET_REGISTRATION_VALUE
	});
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	useEffect(() => {
		if (data) {
			const parsedFormData = formatFormDefaultValues({
				inputSchemas: inputSchema,
				formData: data,
				locale,
				lookupType: LOOKUP_TYPES.EMPLOYER as UserType
			});
			methods.reset(parsedFormData); // Reset form with new default values
		}
	}, [data]);

	const onSubmit = (data: FieldValues) => {
		submitEditProfile({
			data: {
				...data,
				translations: generateTranslatedCompanyData({
					companyData: data
				})
			},
			t
		});
	};
	const {isUploading, onFileUploadStart, onFileUploadEnd} = useFileUpload();

	return (
		<Card my="lg" px="0">
			<FormProvider {...methods}>
				<form
					onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}
				>
					<EmployerMainEditInputsProfileForm
						sections={schemas}
						socialMediaSchema={socialMediaFormSchema}
						onFileUploadStart={onFileUploadStart}
						onFileUploadEnd={onFileUploadEnd}
					/>
					<Grid mb="sm" gutter="sm" justify="flex-end" px="md">
						<GridCol span={{lg: 2}}>
							<KbLink href={ROUTES.EMPLOYER_PROFILE}>
								<KbButton
									schema={{
										label: t('cancel'),
										variant: 'default',
										disabled: loading
									}}
								/>
							</KbLink>
						</GridCol>
						<GridCol span={{lg: 2}}>
							<KbButton
								schema={{
									label: t('update_now'),
									type: 'submit',
									loading,
									disabled: loading || isUploading
								}}
							/>
						</GridCol>
					</Grid>
				</form>
			</FormProvider>
			{error && (
				<Box mt="lg">
					<KbBlockquoteMessage>
						<Text c="danger.5">{error?.message}</Text>
					</KbBlockquoteMessage>
				</Box>
			)}
			{errorSubmitEditProfile?.message && (
				<Box mt="lg">
					<KbBlockquoteMessage>
						<Text c="danger.5">
							{errorSubmitEditProfile?.message}
						</Text>
					</KbBlockquoteMessage>
				</Box>
			)}
		</Card>
	);
};

export default EditProfile;
