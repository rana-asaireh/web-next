import {useSalaryScaleLevels} from '@settings/_lib/hooks/offer-settings/use-salary-scale-levels';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import React from 'react';
import {getLevelsFormSchema} from '@settings/_lib/utils/offer-settings/salary-scale-level-schema';
import {useLocale, useTranslations} from 'next-intl';
import {Control} from 'react-hook-form';
import {ISalaryScaleData} from '@settings/_lib/models/offer-settings/salary-scale.interface';

export const SalaryScaleLevels = ({control}: {control: Control<ISalaryScaleData>}): React.ReactElement => {
	const t = useTranslations('core');
	const {salaryScaleData, isScaleLevelFieldDisabled} = useSalaryScaleLevels({control});
	const locale = useLocale().toUpperCase();

	return (
		<>
			{salaryScaleData?.map((scale, index) => (
				<KbInputsRenderer
					key={scale._id}
					inputSchema={getLevelsFormSchema({t, scale, locale, disabled: isScaleLevelFieldDisabled({index})})}
				/>
			))}
		</>
	);
};
