import React, {useEffect} from 'react';
import {FormProvider} from 'react-hook-form';
import {Box, Grid, Text} from '@mantine/core';
import {KbBlockquoteMessage, KbInputsRenderer} from '@bloovo/web-core/ui';
import {ISalaryPosition, ISalaryPositionModalProps} from '@settings/_lib/models/offer-settings/salary-range.interface';
import {useSalaryPositionForm} from '@settings/_lib/hooks/offer-settings/salary-range/use-salary-position-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useLocale, useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {getSalaryRangePositionSchema} from '@settings/_lib/utils/offer-settings/salary-range/salary-range';
import {handleFormErrors} from '@bloovo/web-core/error';

export const SalaryPositionModal = ({
	isPositionModalOpened,
	onClosePositionModal,
	selectedSalaryRange
}: ISalaryPositionModalProps): React.ReactElement => {
	const {title, submitLabel, onSubmit, isSubmittingLoading, error, resetErrors} = useSalaryPositionForm({
		selectedSalaryRange,
		onClosePositionModal
	});
	const t = useTranslations('salary_range');
	const salaryRangePositionSchema = getSalaryRangePositionSchema({t});
	const methods = useZodForm<ISalaryPosition>({
		inputSchema: salaryRangePositionSchema,
		validateDependencyFields: true,
		defaultValues: {
			name: '',
			min: null,
			max: null,
			average: null
		}
	});
	const local = useLocale() as LANGUAGES_ABBREVIATION;
	useEffect(() => {
		if (selectedSalaryRange) {
			const {salary_position} = selectedSalaryRange || {};
			methods.reset({...salary_position});
		}

		return () => {
			methods.reset({});
			resetErrors();
		};
	}, [selectedSalaryRange, local, methods]);

	return (
		<KbModal
			modalSchema={{
				closeIcon: true,
				title,
				type: 'submit',
				submitLabel,
				size: 'lg'
			}}
			isModalFooterDisabled={isSubmittingLoading}
			onCloseModal={onClosePositionModal}
			opened={isPositionModalOpened}
			onSubmitClick={methods.handleSubmit(onSubmit, handleFormErrors)}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
					<Grid>
						{salaryRangePositionSchema?.map((schema) => (
							<Grid.Col key={schema.name}>
								<KbInputsRenderer inputSchema={schema} />
							</Grid.Col>
						))}
					</Grid>
					{error?.errors && error?.errors?.length > 0 && (
						<Box mt="md">
							<KbBlockquoteMessage>
								<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error?.errors[0]?.error?.message}</Text>
							</KbBlockquoteMessage>
						</Box>
					)}
				</form>
			</FormProvider>
		</KbModal>
	);
};
