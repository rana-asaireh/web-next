import {useSalaryScaleLevels} from '@settings/_lib/hooks/offer-settings/use-salary-scale-levels';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import React from 'react';
import {getLevelsFormSchema} from '@settings/_lib/utils/offer-settings/salary-scale-level-schema';
import {useLocale, useTranslations} from 'next-intl';
import {Control} from 'react-hook-form';
import {IOfferLetterFormValues} from '@settings/_lib/models/offer-letter.interface';

export const SalaryScaleLevels = ({
	control
}: {
	control: Control<IOfferLetterFormValues, IOfferLetterFormValues>;
}): React.ReactElement => {
	const {salaryScaleData, getDisabledField} = useSalaryScaleLevels({control});
	const locale = useLocale().toUpperCase();
	const t = useTranslations('core');

	return (
		<>
			{salaryScaleData?.map((scale, index) => (
				<KbInputsRenderer
					key={`${scale._id}-${scale.name}`}
					inputSchema={getLevelsFormSchema({t, scale, locale, disabled: getDisabledField({index})})}
				/>
			))}
		</>
	);
};
