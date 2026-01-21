'use client';

import React, {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {Box} from '@mantine/core';
import {KbCounter} from '@bloovo/web-core/ui';
import {ISalaryScaleCounterProps} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {useScreen} from '@bloovo/web-core/hooks';

/**
 * SalaryScaleCounter component for managing the number of salary scale levels.
 * Uses KbCounter with increment/decrement callbacks that modify the form's levels array.
 *
 * @param {ISalaryScaleCounterProps} props - Component props.
 * @returns {ReactNode} The rendered counter component.
 */
const SalaryScaleCounter = ({fields, append, remove}: ISalaryScaleCounterProps): ReactNode => {
	const t = useTranslations('salary_scale_structure');
	const {isSmallScreen} = useScreen();
	const levelsCount = fields.length;

	/**
	 * Handles increment action - adds a new level to the array.
	 */
	const handleIncrement = ({incrementHandler}: {value: number; incrementHandler: () => void}): void => {
		append({name: ''});
		incrementHandler();
	};

	/**
	 * Handles decrement action - removes the last level from the array.
	 */
	const handleDecrement = ({decrementHandler}: {value: number; decrementHandler: () => void}): void => {
		if (levelsCount > 1) {
			remove(levelsCount - 1);
			decrementHandler();
		}
	};

	return (
		<Box w={isSmallScreen ? '100%' : 300}>
			<KbCounter
				label={t('number_of_levels')}
				value={levelsCount}
				min={1}
				onIncrement={handleIncrement}
				onDecrement={handleDecrement}
				disabled={false}
				size="lg"
				isRequired={true}
			/>
		</Box>
	);
};

export default SalaryScaleCounter;
