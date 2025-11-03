'use client';

import {ReactNode, useEffect, useMemo} from 'react';
import InviewsTargetProfilePersonalityList from '@settings/_lib/components/inviews/inviews-target-profile-personality-list';
import {Box, Card, Divider, Flex, Stack, Text, Title} from '@mantine/core';
import InviewsTargetProfileCultureFitList from '@settings/_lib/components/inviews/inviews-target-profile-culture-fit-list';
import InviewsTargetProfileSubmitForm from '@settings/_lib/components/inviews/inviews-target-profile-submit-form';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';
import {useLocale, useTranslations} from 'next-intl';
import {KbButton, KbImage} from '@bloovo/web-core/ui';
import useInviewsTargetProfilesActions from '@settings/_lib/hooks/inviews/use-inviews-target-profiles-actions';
import {FieldValues, FormProvider, useWatch} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useTargetProfileTypes} from '@settings/_lib/hooks/inviews/use-target-profile-types';
import {
	getInviewTargetProfileForm,
	getInviewTargetProfileTestPassSchema
} from '@settings/_lib/utils/inviews';
import useInviewsTargetProfileSubmission from '@settings/_lib/hooks/inviews/use-inviews-target-profile-submission';
import {prepareFormData} from '@bloovo/web-core/utils';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';

const InviewsTargetProfilesFormWrapper = (): ReactNode => {
	const t = useTranslations('inviews');
	const locale = useLocale() as LANGUAGES_ABBREVIATION;
	const {
		targetProfileData,
		submitLoading,
		submitTargetProfile,
		buildItemsPayload
	} = useInviewsTargetProfileSubmission({t});

	const {targetProfileTypesOptions, selectedTypeKey, handleSelectType} =
		useTargetProfileTypes({
			initialTypeId: targetProfileData?.target_profile_type as string
		});

	const baseSchema = useMemo(
		() =>
			getInviewTargetProfileForm({t, options: targetProfileTypesOptions}),
		[t, targetProfileTypesOptions]
	);

	const methods = useZodForm({
		inputSchema: baseSchema
	});

	const selectedProfileType = useWatch({
		name: 'target_profile_type',
		control: methods.control
	});

	useEffect(() => {
		if (!!targetProfileData || !targetProfileTypesOptions.length) return;
		methods.setValue(
			'target_profile_type',
			targetProfileTypesOptions[0].value
		);
	}, [targetProfileTypesOptions]);

	useEffect(() => {
		if (!targetProfileData) return;
		prepareFormData(targetProfileData, locale, '');
		methods.reset(targetProfileData);
	}, [targetProfileData]);

	// Update form schema on type change
	useEffect(() => {
		handleSelectType({value: selectedProfileType});

		methods.setValue(
			'test_pass_percentage',
			selectedTypeKey === 'MILITARY' ? 70 : null
		);
	}, [selectedProfileType, selectedTypeKey]);

	// Compute full schema dynamically (with MILITARY-specific field)
	const dynamicSchema = useMemo(() => {
		if (selectedTypeKey === 'MILITARY') {
			return [...baseSchema, getInviewTargetProfileTestPassSchema({t})];
		}

		return baseSchema;
	}, [selectedTypeKey, baseSchema]);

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

	useEffect(() => {
		// Sync personality + weights defaults (especially for MILITARY)
		if (Object.keys(personalityValues || {}).length > 0) {
			Object.entries(personalityValues).forEach(([key, value]) => {
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
				methods.setValue(key as any, value);
			});
		}
	}, [personalityValues]);

	const handleSubmit = async (data: FieldValues) => {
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
								inviewsTargetProfileSchema={dynamicSchema}
							/>
							<Divider mt="md" />
							<Stack px="lg">
								<Title order={6}>
									{t('create_inviews_targeted_profile')}
								</Title>
								<Title order={6} fw={500}>
									{t('personality')}
								</Title>
								<Text fz="sm">{t('you_are_looking_for')}</Text>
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
									<Stack justify="align" mt="xl" mb="sm">
										<Title order={6} ta="center" w="100%">
											{t('based_on_your_target')}
										</Title>
										<KbImage
											schema={{
												src: '/svg/arrow-d.svg',
												alt: t('based_on_your_target'),
												width: 75,
												height: 89
											}}
										/>
									</Stack>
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
							</Flex>
						</Stack>
					</form>
				</FormProvider>
			</Card>
		</Stack>
	);
};

export default InviewsTargetProfilesFormWrapper;
