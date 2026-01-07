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
import {KbStepperTabs} from '@core-adapter/_lib/components/kb-stepper-tabs/kb-stepper-tabs';

const SalaryScaleStructureForm = (): ReactNode => {
	const router = useRouter();
	const {isSmallScreen} = useScreen();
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
							<Flex>
								<KbStepperTabs
									tabsList={stepperSteps}
									size="lg"
									showCount={false}
									disabled={true}
									withAscCount={true}
									backgroundColor="#f6f7fb"
									activeBackgroundColor="#f6f7fb"
									textSchema={{fw: 300, maw: 175}}
								/>
							</Flex>
							<Flex
								justify="space-between"
								wrap="wrap"
								gap="md"
								bg="linear-gradient(to right, var(--mantine-color-primary-1), white)"
								p="lg"
								bdrs="lg"
							>
								<SalaryScaleCounter fields={fields} append={append} remove={remove} />
								<KbButton
									schema={{
										label: t('add_units'),
										leftSection: <IconPlus size={20} stroke={2} />,
										fullWidth: isSmallScreen,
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
							</Flex>

							{/* Levels List */}
							<SalaryScaleLevelsList fields={fields} />

							{/* Submit Button */}
							<KbProtected {...SETTINGS_OFFERS_PERMISSIONS.canUpdateSalaryScaleStructure()}>
								<Flex justify="flex-end">
									{/*<KbFormButtonWrapper>*/}
									<KbButton
										schema={{
											label: t('update'),
											type: 'submit',
											fullWidth: isSmallScreen,
											loading: isSubmitLoading,
											disabled: disabledSubmitForm,
											size: 'lg'
										}}
									/>
									{/*</KbFormButtonWrapper>*/}
								</Flex>
							</KbProtected>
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
