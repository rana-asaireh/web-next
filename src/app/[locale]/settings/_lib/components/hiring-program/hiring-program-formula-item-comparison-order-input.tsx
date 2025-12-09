import React, {memo} from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IUseHiringProgramFormulaComparisonOrderProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {useHiringProgramFormulaComparisonOrder} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-comparison-order';

const HiringProgramFormulaItemComparisonOrderInput = ({
	namePrefix,
	formulaFieldIndex,
	jobpostDropdownValue
}: IUseHiringProgramFormulaComparisonOrderProps & {
	jobpostDropdownValue?: string;
}): React.ReactElement | null => {
	const {showComparisonOrder, comparisonOrderSchema} = useHiringProgramFormulaComparisonOrder({
		namePrefix,
		formulaFieldIndex,
		jobpostDropdownValue
	});

	return !showComparisonOrder ? null : <KbInputsRenderer inputSchema={comparisonOrderSchema} />;
};

export default memo(HiringProgramFormulaItemComparisonOrderInput);
