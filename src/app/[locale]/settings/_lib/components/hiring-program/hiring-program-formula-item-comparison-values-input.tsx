import React, {memo} from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useHiringProgramFormulaComparisonValues} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-comparison-values';
import {MatchingFormulaItemPath} from '@settings/_lib/models/hiring-program/hiring-program.type';
import {IJobseekerField} from '@settings/_lib/models/hiring-program/hiring-program.interface';

const HiringProgramFormulaItemComparisonValuesInput = ({
	namePrefix,
	jobseekerFields,
	fieldValue,
	subFieldValue,
	relationValue,
	compareFromJobPost
}: {
	namePrefix: MatchingFormulaItemPath;
	jobseekerFields: IJobseekerField[];
	fieldValue?: string;
	subFieldValue?: string;
	relationValue?: string;
	compareFromJobPost?: boolean;
}): React.ReactElement | null => {
	const {showComparisonValues, comparisonValuesSchema, inputKey} = useHiringProgramFormulaComparisonValues({
		namePrefix,
		jobseekerFields,
		fieldValue,
		subFieldValue,
		relationValue,
		compareFromJobPost
	});

	return !showComparisonValues ? null : <KbInputsRenderer key={inputKey} inputSchema={comparisonValuesSchema} />;
};

export default memo(HiringProgramFormulaItemComparisonValuesInput);
