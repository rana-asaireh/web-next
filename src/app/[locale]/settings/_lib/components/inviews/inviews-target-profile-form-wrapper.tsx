'use client';

import {ReactNode} from 'react';
import InviewsTargetProfilePersonalityList from '@settings/_lib/components/inviews/inviews-target-profile-personality-list';
import {Box, Card, Divider, Flex, Stack, Text} from '@mantine/core';
import InviewsTargetProfileCultureFitList from '@settings/_lib/components/inviews/inviews-target-profile-culture-fit-list';
import InviewsTargetProfileSubmitForm from '@settings/_lib/components/inviews/inviews-target-profile-submit-form';
import {useTranslations} from 'next-intl';
import {KbBlockquoteMessage} from '@bloovo/web-core/ui';
import useInviewsTargetProfilesActions from '@settings/_lib/hooks/inviews/use-inviews-target-profiles-actions';
import {FormProvider} from 'react-hook-form';
import {useTargetProfileTypes} from '@settings/_lib/hooks/inviews/use-target-profile-types';
import useInviewsTargetProfileSubmission from '@settings/_lib/hooks/inviews/use-inviews-target-profile-submission';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_INVIEWS_PERMISSIONS} from '@settings/_lib/permissions/settings.inviews.permissions';
import InviewsTargetProfileCultureFitNote from './inviews-target-profile-culture-fit-note';
import InviewsTargetProfilePersonalityNote from './inviews-target-profile-personality-note';
import {useInviewsTargetProfilesSync} from '@settings/_lib/hooks/inviews/use-inviews-target-profiles-personalities-sync';
import {useInviewsTargetProfilesForm} from '@settings/_lib/hooks/inviews/use-inviews-target-profiles-form';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import KbSubmitFormButton from '@core-adapter/_lib/components/kb-submit-form-button/kb-submit-form-button';
import {
	IS_MILITARY_INVIEWS_TARGET_PROFILE_TYPE,
	IS_PROFESSIONALS_INVIEWS_TARGET_PROFILE_TYPE
} from '@settings/_lib/constants/inviews.constant';
import {ITargetProfileSubmission} from '@settings/_lib/models/inviews.interface';

const InviewsTargetProfilesFormWrapper = (): ReactNode => {
	const t = useTranslations('inviews');

	const {targetProfileData, submitLoading, targetProfileId, error, submitTargetProfile, buildItemsPayload} =
		useInviewsTargetProfileSubmission({t});

	const {targetProfileTypesOptions, selectedTypeKey, visibleFields, handleSelectedTargetProfileType} =
		useTargetProfileTypes({
			initialTypeId: targetProfileData?.target_profile_type as string
		});

	const {methods, allSchemas, targetProfileFormSchema} = useInviewsTargetProfilesForm({
		t,
		targetProfileData,
		targetProfileTypesOptions,
		selectedTypeKey,
		visibleFields,
		targetProfileId,
		handleSelectedTargetProfileType
	});

	const {methods, allSchemas, targetProfileFormSchema, selectedProfileType} = useInviewsTargetProfilesForm({
		t,
		targetProfileData,
		targetProfileTypesOptions,
		selectedTypeKey,
		visibleFields,
		targetProfileId,
		handleSelectedTargetProfileType
	});

	const {
		targetProfilePersonalities,
		personalityValues,
		cultureFitResults,
		isLoadingPersonalities,
		handleValueChange
	} = useInviewsTargetProfilesActions({
		selectedProfileType: selectedTypeKey,
		targetProfileData,
		selectedTypeId: selectedProfileType
	});

	useInviewsTargetProfilesSync({methods, personalityValues});

	const handleSubmit = async (data: ITargetProfileSubmission) => {
		await submitTargetProfile({
			payload: {
				name: data.name,
				target_profile_type: data.target_profile_type,
				...(data.test_pass_percentage && {
					test_pass_percentage: data.test_pass_percentage
				}),
				items: buildItemsPayload({
					personalityValues,
					formValues: data,
					currentPersonalities: targetProfilePersonalities
				})
			}
		});
	};

	return (
		<Stack gap={0}>
			<KbBackWithTitle
				title={targetProfileData ? t('update_targeted_profile') : t('create_targeted_profile')}
				withBack={true}
			/>

			<Card p={0}>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(handleSubmit)}>
						<Stack>
							<InviewsTargetProfileSubmitForm
								inviewsTargetProfileSchema={
									IS_MILITARY_INVIEWS_TARGET_PROFILE_TYPE({
										type: selectedTypeKey
									})
										? allSchemas
										: targetProfileFormSchema
								}
							/>
							<Divider mt="md" />
							<Stack px="lg">
								<InviewsTargetProfilePersonalityNote />
								<InviewsTargetProfilePersonalityList
									targetProfilePersonalities={targetProfilePersonalities}
									isLoadingPersonalities={isLoadingPersonalities}
									withWeight={IS_MILITARY_INVIEWS_TARGET_PROFILE_TYPE({
										type: selectedTypeKey
									})}
									personalityValues={personalityValues}
									handleValueChange={handleValueChange}
								/>
							</Stack>
							{IS_PROFESSIONALS_INVIEWS_TARGET_PROFILE_TYPE({
								type: selectedTypeKey
							}) && (
								<>
									<InviewsTargetProfileCultureFitNote />
									<Box px="lg">
										<InviewsTargetProfileCultureFitList
											cultureFitResults={cultureFitResults}
											isLoadingPersonalities={isLoadingPersonalities}
										/>
									</Box>
								</>
							)}

							{error?.message && (
								<Box mt="lg">
									<KbBlockquoteMessage>
										<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error?.message}</Text>
									</KbBlockquoteMessage>
								</Box>
							)}

							<Flex justify="flex-end" p="lg">
								<KbProtected
									requiredPermissions={
										targetProfileData
											? SETTINGS_INVIEWS_PERMISSIONS.canEditInviewTargetProfiles()
												.requiredPermissions
											: SETTINGS_INVIEWS_PERMISSIONS.canAddInviewTargetProfiles()
												.requiredPermissions
									}
								>
									<KbSubmitFormButton
										buttonSchema={{
											label: targetProfileData ? t('update') : t('submit'),
											type: 'submit',
											loading: submitLoading
										}}
									/>
								</KbProtected>
							</Flex>
						</Stack>
					</form>
				</FormProvider>
			</Card>
		</Stack>
	);
};

export default InviewsTargetProfilesFormWrapper;
