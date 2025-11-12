'use client';

import {ReactNode} from 'react';
import InviewsTargetProfilePersonalityList from '@settings/_lib/components/inviews/inviews-target-profile-personality-list';
import {Box, Card, Divider, Flex, Stack, Title} from '@mantine/core';
import InviewsTargetProfileCultureFitList from '@settings/_lib/components/inviews/inviews-target-profile-culture-fit-list';
import InviewsTargetProfileSubmitForm from '@settings/_lib/components/inviews/inviews-target-profile-submit-form';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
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

const InviewsTargetProfilesFormWrapper = (): ReactNode => {
	const t = useTranslations('inviews');

	const {
		targetProfileData,
		submitLoading,
		targetProfileId,
		submitTargetProfile,
		buildItemsPayload
	} = useInviewsTargetProfileSubmission({t});

	const {
		targetProfileTypesOptions,
		selectedTypeKey,
		visibleFields,
		handleSelectedTargetProfileType
	} = useTargetProfileTypes({
		initialTypeId: targetProfileData?.target_profile_type as string
	});

	const {methods, allSchemas, targetProfileFormSchema} =
		useInviewsTargetProfilesForm({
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
		targetProfileData
	});

	useInviewsTargetProfilesSync({methods, personalityValues});

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const handleSubmit = async (data: any) => {
		await submitTargetProfile({
			payload: {
				name: data.name,
				target_profile_type: data.target_profile_type,
				...(data.test_pass_percentage && {
					test_pass_percentage: data.test_pass_percentage
				}),
				items: buildItemsPayload({personalityValues, formValues: data})
			}
		});
	};

	return (
		<Stack>
			<Flex justify="space-between" align="center">
				<Title order={5}>
					{targetProfileData
						? t('update_targeted_profile')
						: t('create_targeted_profile')}
				</Title>
				<KbBack />
			</Flex>

			<Card p={0}>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(handleSubmit)}>
						<Stack>
							<InviewsTargetProfileSubmitForm
								inviewsTargetProfileSchema={
									selectedTypeKey === 'MILITARY'
										? allSchemas
										: targetProfileFormSchema
								}
							/>
							<Divider mt="md" />
							<Stack px="lg">
								<InviewsTargetProfilePersonalityNote />
								<InviewsTargetProfilePersonalityList
									targetProfilePersonalities={
										targetProfilePersonalities
									}
									isLoadingPersonalities={
										isLoadingPersonalities
									}
									withWeight={selectedTypeKey === 'MILITARY'}
									personalityValues={personalityValues}
									handleValueChange={handleValueChange}
								/>
							</Stack>
							{selectedTypeKey === 'PROFESSIONALS' && (
								<>
									<InviewsTargetProfileCultureFitNote />
									<Box px="lg">
										<InviewsTargetProfileCultureFitList
											cultureFitResults={
												cultureFitResults
											}
											isLoadingPersonalities={
												isLoadingPersonalities
											}
										/>
									</Box>
								</>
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
									<KbButton
										schema={{
											label: targetProfileData
												? t('update')
												: t('submit'),
											fullWidth: false,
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
