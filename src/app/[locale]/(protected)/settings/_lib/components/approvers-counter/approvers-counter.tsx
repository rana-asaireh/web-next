'use client';

import {ReactNode} from 'react';
import {InputLabel, SimpleGrid, Stack} from '@mantine/core';
import {KbCounter, KbGradientCard} from '@bloovo/web-core/ui';
import {useRequisitionApproversCounter} from '@settings/_lib/hooks/use-requisition-approvers-counter';
import {Controller, useFormContext} from 'react-hook-form';
import {ITranslateFunction} from '@bloovo/web-core/models';

const ApproversCounter = ({t, name = 'approversLevelsCounter'}: {t: ITranslateFunction; name?: string}): ReactNode => {
	const {control, setValue} = useFormContext();
	const {value, handleIncrement, handleDecrement} = useRequisitionApproversCounter({
		name,
		control,
		setValue
	});

	return (
		<KbGradientCard p="lg">
			<SimpleGrid cols={{base: 1, sm: 2}} w={{base: '100%', sm: '85%'}}>
				<Stack gap="0">
					<InputLabel required>{t('number_of_approvers')}</InputLabel>
					<Controller
						control={control}
						defaultValue={value ?? 0}
						name={name}
						render={({field}) => (
							<KbCounter
								{...field}
								value={field.value ?? 0}
								min={0}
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

export default ApproversCounter;
