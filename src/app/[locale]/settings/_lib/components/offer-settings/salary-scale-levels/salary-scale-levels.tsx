import {useSalaryScaleLevels} from '@settings/_lib/hooks/offer-settings/use-salary-scale-levels';
import React from 'react';
import {SalaryScaleLevelsItem} from '@settings/_lib/components/offer-settings/salary-scale-levels/salary-scale-levels-item';

export const SalaryScaleLevels = (): React.ReactElement => {
	const {salaryScaleData} = useSalaryScaleLevels();

	return (
		<>
			{salaryScaleData?.map((scale, index) => (
				<SalaryScaleLevelsItem key={scale._id} scale={scale} index={index} />
			))}
		</>
	);
};
