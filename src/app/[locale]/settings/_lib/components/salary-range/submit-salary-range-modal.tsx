import React, {useEffect} from 'react';
import {FormProvider} from 'react-hook-form';
import {Box, SimpleGrid, Text} from '@mantine/core';
import {KbBlockquoteMessage, KbInputsRenderer} from '@bloovo/web-core/ui';
import {ISubmitSalaryRangeModalProps} from '@settings/_lib/models/offer-settings/salary-range.interface';
import {useSalaryRangeForm} from '@settings/_lib/hooks/salary-range/use-salary-range-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useLocale} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {SalaryScaleLevels} from '@settings/_lib/components/offer-settings/salary-scale-levels/salary-scale-levels';
import {getCreateSalaryRangeSchema} from '@settings/_lib/utils/offer-settings/salary-range/salary-range-schema';
import {prepareFormData} from '@bloovo/web-core/utils';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

export const SubmitSalaryRangeModal = ({
	selectedSalaryRange,
	onCloseCreateModal,
	isCreateModalOpened
}: ISubmitSalaryRangeModalProps): React.ReactElement => {
	const {modalTitle, onSubmit, submitLabel, isSubmittingSalaryRange, error, closeLabel} = useSalaryRangeForm({
		selectedSalaryRange,
		closeModal: onCloseCreateModal
	});
	const local = useLocale() as LANGUAGES_ABBREVIATION;
	const inputSchema = getCreateSalaryRangeSchema();
	const methods = useZodForm({inputSchema: [inputSchema]});
	useEffect(() => {
		if (selectedSalaryRange) {
			const {range_from, range_to, units} = selectedSalaryRange;
			const defaultValues = {
				range: [range_from, range_to],
				...Object.fromEntries(units.map((unit) => [unit.level.name, unit._id]))
			};
			prepareFormData(defaultValues, local, '');
			methods.reset(defaultValues);
		} else {
			methods.reset({});
		}

		return () => {
			methods.reset({});
		};
	}, [selectedSalaryRange, onCloseCreateModal, local]);

	return (
		<KbModal
			modalSchema={{
				title: modalTitle,
				size: 'lg',
				titleSize: 'lg',
				type: 'submit',
				closeIcon: true,
				submitLabel,
				closeLabel
			}}
			onSubmitClick={methods.handleSubmit(onSubmit)}
			opened={isCreateModalOpened}
			setOpened={() => {
				onCloseCreateModal();
				methods.reset();
			}}
			onCloseModal={() => {
				onCloseCreateModal();
				methods.reset();
			}}
			isModalFooterDisabled={isSubmittingSalaryRange}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit(onSubmit)}>
					<SimpleGrid spacing="md" cols={1}>
						<SalaryScaleLevels />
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
