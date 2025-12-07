import React from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IUseHiringProgramFormulaComparisonValuesProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {useHiringProgramFormulaComparisonValues} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-comparison-values';

const HiringProgramFormulaItemComparisonValuesInput = ({
	namePrefix,
	jobseekerFields
}: IUseHiringProgramFormulaComparisonValuesProps): React.ReactElement | null => {
	const {showComparisonValues, comparisonValuesSchema, inputKey} = useHiringProgramFormulaComparisonValues({
		namePrefix,
		jobseekerFields
	});

	return !showComparisonValues ? null : <KbInputsRenderer key={inputKey} inputSchema={comparisonValuesSchema} />;
};

export default HiringProgramFormulaItemComparisonValuesInput;
