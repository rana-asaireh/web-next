'use client';

import React from 'react';
import {FormProvider} from 'react-hook-form';
import {Box, Grid, Text} from '@mantine/core';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {KbBlockquoteMessage, KbInputsRenderer} from '@bloovo/web-core/ui';
import {useSalaryScaleUnitForm} from '@settings/_lib/hooks/offer-settings/use-salary-scale-unit-form';
import {ISalaryScaleUnitSubmitModalProps} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {handleFormErrors} from '@bloovo/web-core/error';

/**
 * SalaryScaleUnitSubmitModal component renders a modal for creating or editing salary scale units.
 * Handles multilingual name inputs, level selection, parent unit selection, and approvers.
 *
 * @param {ISalaryScaleUnitSubmitModalProps} props - Component props.
 * @returns {React.ReactElement} The rendered modal component.
 */
export const SalaryScaleUnitSubmitModal = ({
	opened,
	onClose,
	selectedUnit,
	onSubmit,
	isSubmitting,
	error,
	salaryScaleLevels
}: ISalaryScaleUnitSubmitModalProps): React.ReactElement => {
	const errorMassage = error?.message || error?.errors?.[0]?.error?.message;
	const {methods, inputSchemas, title, submitLabel, showParentUnitsList} = useSalaryScaleUnitForm({
		selectedUnit,
		opened,
		salaryScaleLevels
	});

	return (
		<KbModal
			modalSchema={{
				closeIcon: true,
				title,
				type: 'submit',
				submitLabel
			}}
			onSubmitClick={methods.handleSubmit(onSubmit, handleFormErrors)}
			isModalFooterDisabled={isSubmitting}
			onCloseModal={onClose}
			opened={opened}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
					<Grid gutter="md">
						{inputSchemas.map((schema) => (
							<Grid.Col key={schema.name}>
								<KbInputsRenderer
									inputSchema={schema}
									onInputChange={({inputName}) => {
										if (inputName === 'level') showParentUnitsList();
									}}
								/>
							</Grid.Col>
						))}
					</Grid>
					{errorMassage && (
						<Box mt="lg">
							<KbBlockquoteMessage>
								<Text c={LAYOUT_COLORS.DANGER_COLOR}>{errorMassage}</Text>
							</KbBlockquoteMessage>
						</Box>
					)}
				</form>
			</FormProvider>
		</KbModal>
	);
};

export default SalaryScaleUnitSubmitModal;
