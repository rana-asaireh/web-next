import React, {useEffect} from 'react';
import {FormProvider} from 'react-hook-form';
import {Grid, GridCol, Text} from '@mantine/core';
import {KbBlockquoteMessage, KbInputsRenderer} from '@bloovo/web-core/ui';
import {ISalaryPositionModalProps} from '@settings/_lib/models/offer-settings/salary-range.interface';
import {useSalaryPositionForm} from '@settings/_lib/hooks/salary-range/use-salary-position-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {getSalaryRangePosition} from '@settings/_lib/utils/offer-settings/salary-range/salary-range-schema';
import {useLocale, useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {prepareFormData} from '@bloovo/web-core/utils';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

export const SalaryPositionModal = ({
	isPositionModalOpened,
	onClosePositionModal,
	selectedSalaryRange
}: ISalaryPositionModalProps): React.ReactElement => {
	const {title, submitLabel, onSubmit, isSubmittingLoading, error} = useSalaryPositionForm({
		selectedSalaryRange,
		onClosePositionModal
	});
	const {settings} = useWebsiteSettings();
	const symbol = settings?.default_currency?.abbreviation || '';
	const t = useTranslations('salary_range');
	const inputSchema = getSalaryRangePosition({t, symbol});
	const methods = useZodForm({inputSchema});
	const local = useLocale() as LANGUAGES_ABBREVIATION;
	useEffect(() => {
		if (selectedSalaryRange) {
			const {salary_position} = selectedSalaryRange;
			prepareFormData({...salary_position}, local, '');
			methods.reset({...salary_position});
		}

		return () => {
			methods.reset();
		};
	}, [selectedSalaryRange, local, methods]);

	return (
		<KbModal
			modalSchema={{
				closeIcon: true,
				title,
				type: 'submit',
				disabled: isSubmittingLoading,
				submitLabel,
				size: 'lg'
			}}
			onSubmitClick={methods.handleSubmit(onSubmit)}
			isModalFooterDisabled={isSubmittingLoading}
			onCloseModal={onClosePositionModal}
			setOpened={onClosePositionModal}
			opened={isPositionModalOpened}
		>
			<FormProvider {...methods}>
				<form onSubmit={onSubmit}>
					<Grid>
						{inputSchema?.map((schema) => (
							<GridCol key={schema.name}>
								<KbInputsRenderer inputSchema={schema} />
							</GridCol>
						))}
					</Grid>
					{error?.message && (
						<KbBlockquoteMessage>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error?.message}</Text>
						</KbBlockquoteMessage>
					)}
				</form>
			</FormProvider>
		</KbModal>
	);
};
