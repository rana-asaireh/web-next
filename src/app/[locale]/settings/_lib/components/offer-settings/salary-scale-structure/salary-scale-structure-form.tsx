'use client';

import React, {ReactNode} from 'react';
import {useFieldArray, useFormContext} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {Flex, Stack} from '@mantine/core';
import {IconPlus} from '@tabler/icons-react';
import {IKbStepperTab, KbButton, KbStepperTabs} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {
	ISalaryScaleLevelFormValues,
	ISalaryScaleStructureFormProps
} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import SalaryScaleCounter from './salary-scale-counter';
import SalaryScaleLevelsList from './salary-scale-levels-list';
import {OFFER_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useRouter} from 'next/navigation';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

/**
 * SalaryScaleStructureForm component renders the form for managing salary scale levels.
 * Includes a stepper preview, counter for levels, and the list of level inputs.
 * This component manages the single useFieldArray instance and passes it to children.
 *
 * @param {ISalaryScaleStructureFormProps} props - Component props.
 * @returns {ReactNode} The rendered form component.
 */
const SalaryScaleStructureForm = ({isLoading, isUpdating, onSubmit}: ISalaryScaleStructureFormProps): ReactNode => {
	const t = useTranslations('salary_scale_structure');
	const {handleSubmit, formState, control} = useFormContext<ISalaryScaleLevelFormValues>();
	const router = useRouter();

	// Single useFieldArray instance - shared with children via props
	const {fields, append, remove} = useFieldArray({
		control,
		name: 'levels'
	});

	const isFormValid = formState.isValid;
	// Generate stepper steps from fields - use levels for name values
	const stepperSteps: IKbStepperTab[] = fields?.map((field, index) => ({
		label: field?.name || `Level ${index + 1}`,
		_id: field?.id || `level-${index}`
	}));
	const hasLevels = fields?.length > 0;

	return (
		<form onSubmit={handleSubmit(onSubmit, handleFormErrors)}>
			<Stack gap="lg">
				{hasLevels && (
					<KbStepperTabs
						tabsList={stepperSteps}
						activeStep={stepperSteps?.[0]?._id as string}
						size="lg"
						showCount={false}
						disabled={false}
					/>
				)}

				<Flex justify="space-between" wrap="wrap" gap="md" bg="primary.1" p="lg" bdrs="lg">
					<SalaryScaleCounter fields={fields} append={append} remove={remove} />
					<KbButton
						schema={{
							label: t('add_units'),
							leftSection: <IconPlus size={20} stroke={2} />,
							fullWidth: false,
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
				<Flex justify="flex-end" mt="lg">
					<KbButton
						schema={{
							label: t('update'),
							type: 'submit',
							fullWidth: false,
							loading: isUpdating,
							disabled: !isFormValid || isUpdating || !hasLevels || isLoading,
							size: 'lg'
						}}
					/>
				</Flex>
			</Stack>
		</form>
	);
};

export default SalaryScaleStructureForm;
