'use client';

import {ReactNode} from 'react';
import InviewsTargetProfilePersonalityList from '@settings/_lib/components/inviews/inviews-target-profile-personality-list';
import {Card, Divider, Flex, Stack, Text, Title} from '@mantine/core';
import InviewsTargetProfileCultureFitList from '@settings/_lib/components/inviews/inviews-target-profile-culture-fit-list';
import InviewsTargetProfileSubmitForm from '@settings/_lib/components/inviews/inviews-target-profile-submit-form';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';
import {useTranslations} from 'next-intl';
import {KbButton, KbImage} from '@bloovo/web-core/ui';
import useInviewsTargetProfilesActions from '@settings/_lib/hooks/inviews/use-inviews-target-profiles-actions';
import {FormProvider, useWatch} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useTargetProfileTypes} from '@settings/_lib/hooks/inviews/use-target-profile-types';
import {
	getInviewTargetProfileForm,
	getInviewTargetProfileTestPassSchema
} from '@settings/_lib/utils/inviews';
import {ADMIN_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';

const InviewsTargetProfilesFormWrapper = (): ReactNode => {
	const t = useTranslations('inviews');
	const {targetProfileTypesOptions} = useTargetProfileTypes();
	const inviewsTargetProfileSchema = getInviewTargetProfileForm({
		t,
		options: targetProfileTypesOptions
	});
	const methods = useZodForm({
		inputSchema: [
			...inviewsTargetProfileSchema,
			getInviewTargetProfileTestPassSchema({t})
		]
	});
	const selectedProfileType = useWatch({
		name: 'target_profile_type',
		control: methods.control
	});
	const {targetProfilePersonalities, cultureFitResults, handleValueChange} =
		useInviewsTargetProfilesActions({selectedProfileType});

	return (
		<Stack>
			<Flex justify="space-between" align="center">
				<Title order={5}>{t('create_targeted_profile')}</Title>
				<KbBack route={ADMIN_SETTINGS_ROUTES.INVIEWS} />
			</Flex>
			<Card>
				<FormProvider {...methods}>
					<Stack>
						<InviewsTargetProfileSubmitForm
							inviewsTargetProfileSchema={
								selectedProfileType === 'MILITARY'
									? [
										...inviewsTargetProfileSchema,
										getInviewTargetProfileTestPassSchema(
											{t}
										)
									]
									: inviewsTargetProfileSchema
							}
						/>
						<Divider mt="md" />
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
							handleValueChange={handleValueChange}
						/>
						{selectedProfileType === 'PROFESSIONALS' && (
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
								<InviewsTargetProfileCultureFitList
									cultureFitResults={cultureFitResults}
								/>
							</>
						)}
						<Flex justify="flex-end">
							<KbButton
								schema={{label: t('submit'), fullWidth: false}}
							/>
						</Flex>
					</Stack>
				</FormProvider>
			</Card>
		</Stack>
	);
};

export default InviewsTargetProfilesFormWrapper;
