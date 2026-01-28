import React, {useEffect} from 'react';
import {FormProvider} from 'react-hook-form';
import {Box, SimpleGrid, Text} from '@mantine/core';
import {KbBlockquoteMessage, KbInputsRenderer} from '@bloovo/web-core/ui';
import {ISubmitSalaryRangeModalProps} from '@settings/_lib/models/offer-settings/salary-range.interface';
import {useSalaryRangeForm} from '@settings/_lib/hooks/offer-settings/salary-range/use-salary-range-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {getCreateSalaryRangeSchema} from '@settings/_lib/utils/offer-settings/salary-range/salary-range';
import DependentDropdownsLevels from '@settings/_lib/components/dynamic-levels-form/dependent-dropdowns-levels/dependent-dropdowns-levels';

export const SubmitSalaryRangeModal = ({
	selectedSalaryRange,
	onCloseSubmitModal,
	isSubmitModalOpened
}: ISubmitSalaryRangeModalProps): React.ReactElement => {
	const {modalTitle, onSubmit, submitLabel, isSubmittingSalaryRange, error, closeLabel, salaryScaleData} =
		useSalaryRangeForm({
			selectedSalaryRange,
			closeModal: onCloseSubmitModal
		});
	const inputSchema = getCreateSalaryRangeSchema();
	const methods = useZodForm({inputSchema: [inputSchema], defaultValues: {}});

	useEffect(() => {
		if (selectedSalaryRange) {
			methods.clearErrors();
			const {range_from, range_to, units} = selectedSalaryRange;

			const defaultValues = {
				range: [range_from, range_to],
				...Object.fromEntries(units.map((unit) => [unit.level.name, unit._id]))
			};
			methods.reset(defaultValues);
		} else {
			methods.reset({});
		}

		return () => {
			methods.reset({});
		};
	}, [selectedSalaryRange, isSubmitModalOpened]);

	return (
		<KbModal
			modalSchema={{
				title: modalTitle,
				size: 'lg',
				type: 'submit',
				closeIcon: true,
				submitLabel,
				closeLabel
			}}
			onSubmitClick={methods.handleSubmit(onSubmit)}
			opened={isSubmitModalOpened}
			onCloseModal={() => {
				onCloseSubmitModal();
				methods.reset({});
			}}
			isModalFooterDisabled={isSubmittingSalaryRange}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit(onSubmit)}>
					<SimpleGrid spacing="md" cols={1}>
						<DependentDropdownsLevels dependentDropdownsData={salaryScaleData || []} />
						<KbInputsRenderer inputSchema={inputSchema} />
					</SimpleGrid>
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
