import {getLevelsFormSchema} from '@settings/_lib/utils/offer-settings/salary-scale-level-schema';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import React from 'react';
import {useSalaryScaleLevels} from '@settings/_lib/hooks/offer-settings/use-salary-scale-levels';
import {useLocale, useTranslations} from 'next-intl';
import {ISalaryScaleItem} from '@settings/_lib/models/offer-settings/salary-scale.interface';

export const SalaryScaleLevelsItem = ({scale, index}: {scale: ISalaryScaleItem; index: number}): React.ReactElement => {
	const {isScaleLevelFieldDisabled, watchedValues} = useSalaryScaleLevels();
	const locale = useLocale().toUpperCase();
	const t = useTranslations('core');

	return (
		<KbInputsRenderer
			key={scale._id}
			inputSchema={getLevelsFormSchema({
				t,
				scale,
				locale,
				disabled: isScaleLevelFieldDisabled({index}),
				watchedValues,
				isFirstField: index === 0
			})}
		/>
	);
};
