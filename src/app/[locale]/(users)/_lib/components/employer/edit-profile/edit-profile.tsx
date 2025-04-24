'use client';

import React, {ReactNode, useEffect} from 'react';
import {Box, Card, Grid, GridCol, Text} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {
	getAllInputSchema,
	getEditProfileInputSchema,
	getSocialMediaInputSchema
} from '@employer/_lib/utils/edit-profile-schema';
import JbButton from '@core/ui/components/jb-button/jb-button';
import {FieldValues, FormProvider, useForm} from 'react-hook-form';
import useSubmitEditProfile from '@users/_lib/hooks/use-submit-edit-profile';
import {ROUTES} from '@auth/_lib/constants/constants';
import {formatFormDefaultValues} from '@core/utils/other/form';
import {createZodSchema} from '@core/utils/validations/schema-validations/form-schema.validation';
import {zodResolver} from '@hookform/resolvers/zod';
import useJbFetch from '@hooks/use-jb-fetch';
import {API_LINKS} from '@auth/_lib/constants/apis';
import JbBlockquoteMessage from '@core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {IEmployer} from '@users/_lib/models/employer-profile.interface';
import JbLink from '@/core/ui/components/jb-link/jb-link';
import EmployerMainEditInputsProfileForm from '@users/_lib/components/employer/edit-profile/employer-main-edit-inputs-profile-form/employer-main-edit-inputs-profile-form';
import {handleFormErrors} from '@core/error/error';
import {LOOKUP_TYPES} from '@core/ui/components/jb-inputs/jb-lookup/constants/constants';
import {LANGUAGES} from '@core/models/core.type';
import {UserType} from '@users/_lib/models/user.type';
import useFileUpload from '@core/ui/components/jb-inputs/jb-file-input/hooks/use-file-upload';

const EditProfile = (): ReactNode => {
	const t = useTranslations('employer');
	const schemas = getEditProfileInputSchema({t});
	const socialMediaFormSchema = getSocialMediaInputSchema({t});
	const inputSchema = getAllInputSchema({schemas, socialMediaFormSchema});

	const {
		submitEditProfile,
		loading,
		error: errorSubmitEditProfile
	} = useSubmitEditProfile();

	const methods = useForm({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: inputSchema
			})
		)
	});
	const {data, error} = useJbFetch<IEmployer>({
		url: API_LINKS.GET_REGISTRATION_VALUE
	});
	const locale = useLocale().toUpperCase() as LANGUAGES;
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
		submitEditProfile({data, t});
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
							<JbLink href={ROUTES.EMPLOYER_PROFILE}>
								<JbButton
									schema={{
										label: t('cancel'),
										variant: 'default',
										disabled: loading
									}}
								/>
							</JbLink>
						</GridCol>
						<GridCol span={{lg: 2}}>
							<JbButton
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
					<JbBlockquoteMessage>
						<Text c="danger.5">{error?.message}</Text>
					</JbBlockquoteMessage>
				</Box>
			)}
			{errorSubmitEditProfile?.message && (
				<Box mt="lg">
					<JbBlockquoteMessage>
						<Text c="danger.5">
							{errorSubmitEditProfile?.message}
						</Text>
					</JbBlockquoteMessage>
				</Box>
			)}
		</Card>
	);
};

export default EditProfile;
