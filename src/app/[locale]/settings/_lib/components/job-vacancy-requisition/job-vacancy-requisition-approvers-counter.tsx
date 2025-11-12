'use client';

import {ReactNode} from 'react';
import {InputLabel, SimpleGrid, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbCounter, KbGradientCard} from '@bloovo/web-core/ui';
import {useJobVacancyRequisitionApproversCounter} from '@settings/_lib/hooks/job-vacancy-requisition/use-job-vacancy-requisition-approvers-counter';
import {Controller, useFormContext} from 'react-hook-form';

/**
 * JobVacancyRequisitionApproversCounter
 * - Uses KbCounter for increment/decrement logic.
 * - Keeps value in sync with RHF form state via hook.
 */
const JobVacancyRequisitionApproversCounter = (): ReactNode => {
	const t = useTranslations('job_vacancy_requisition');
	const {control, setValue} = useFormContext();
	const {value, handleIncrement, handleDecrement} =
		useJobVacancyRequisitionApproversCounter({
			control,
			setValue
		});

	return (
		<KbGradientCard p="lg">
			<SimpleGrid cols={{base: 1, sm: 2}} w="85%">
				<Stack gap="0">
					<InputLabel required>{t('number_of_approvers')}</InputLabel>
					<Controller
						control={control}
						defaultValue={value ?? 0}
						name="approversLevelsCounter"
						render={({field}) => (
							<KbCounter
								{...field}
								initialValue={field.value}
								min={0}
								size="lg"
								onIncrement={handleIncrement}
								onDecrement={handleDecrement}
							/>
						)}
					/>
				</Stack>
			</SimpleGrid>
		</KbGradientCard>
	);
};

export default JobVacancyRequisitionApproversCounter;
