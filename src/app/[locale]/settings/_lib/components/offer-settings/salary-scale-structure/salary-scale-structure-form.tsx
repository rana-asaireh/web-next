'use client';

import React, {ReactNode} from 'react';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {Box, Flex, Stack, Text} from '@mantine/core';
import {IconPlus} from '@tabler/icons-react';
import {KbBlockquoteMessage, KbButton} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import SalaryScaleCounter from './salary-scale-counter';
import SalaryScaleLevelsList from './salary-scale-levels-list';
import SalaryScaleStructureFormSkeleton from './salary-scale-structure-form-skeleton';
import {OFFER_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useRouter} from 'next/navigation';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {useSalaryScaleStructure} from '@settings/_lib/hooks/offer-settings/use-salary-scale-structure';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useScreen} from '@bloovo/web-core/hooks';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import KbFormButtonWrapper from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {KbStepperTabs} from '@core-adapter/_lib/components/kstepper-tabs2/kb-stepper-tabs';

const SalaryScaleStructureForm = (): ReactNode => {
	const router = useRouter();
	const {isMediumScreen} = useScreen();
	const t = useTranslations('salary_scale_structure');
	const {
		isLoading,
		isSubmitLoading,
		updateSalaryScaleLevels,
		methods,
		stepperSteps,
		fields,
		remove,
		append,
		error,
		disabledSubmitForm
	} = useSalaryScaleStructure();

	return (
		<>
			{isLoading ? (
				<SalaryScaleStructureFormSkeleton />
			) : (
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(updateSalaryScaleLevels, handleFormErrors)}>
						<Stack gap="sm">
							<Box w={isMediumScreen ? '100%' : '90%'}>
								<KbStepperTabs tabsList={stepperSteps} disabled={true} />
							</Box>
							<Flex
								justify="space-between"
								wrap="wrap"
								gap="md"
								bg="linear-gradient(to right, var(--mantine-color-primary-1), white)"
								p="lg"
								bdrs="lg"
							>
								<SalaryScaleCounter fields={fields} append={append} remove={remove} />
								<KbProtected {...SETTINGS_OFFERS_PERMISSIONS.canCreateSalaryScaleUnits()}>
									<KbButton
										schema={{
											label: t('add_units'),
											leftSection: <IconPlus size={20} stroke={2} />,
											fullWidth: isMediumScreen,
											size: 'lg'
										}}
										onClick={() =>
											router.push(
												getRouteWithLocale({
													route: OFFER_SETTINGS_ROUTES.SALARY_SCALE_UNITS
												})
											)
										}
									/>
								</KbProtected>
							</Flex>

							{/* Levels List */}
							<SalaryScaleLevelsList fields={fields} />

							{/* Submit Button */}
							<Flex justify="flex-end">
								<KbProtected {...SETTINGS_OFFERS_PERMISSIONS.canUpdateSalaryScaleStructure()}>
									<KbFormButtonWrapper>
										<KbButton
											schema={{
												label: t('update'),
												type: 'submit',
												loading: isSubmitLoading,
												disabled: disabledSubmitForm,
												size: 'lg'
											}}
										/>
									</KbFormButtonWrapper>
								</KbProtected>
							</Flex>
						</Stack>

						{error?.message && (
							<Box mt="lg">
								<KbBlockquoteMessage>
									<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error.message}</Text>
								</KbBlockquoteMessage>
							</Box>
						)}
					</form>
				</FormProvider>
			)}
		</>
	);
};

export default SalaryScaleStructureForm;
