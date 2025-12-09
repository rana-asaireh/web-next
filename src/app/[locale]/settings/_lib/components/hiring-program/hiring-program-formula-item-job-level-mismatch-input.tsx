import React, {memo} from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IUseHiringProgramFormulaJobLevelMismatchProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {useHiringProgramFormulaJobLevelMismatch} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-job-level-mismatch';

const HiringProgramFormulaItemJobLevelMismatchInput = ({
	namePrefix,
	formulaFieldIndex,
	jobpostDropdownValue,
	isJobLevelRelatedValue
}: IUseHiringProgramFormulaJobLevelMismatchProps & {
	jobpostDropdownValue?: string;
	isJobLevelRelatedValue?: boolean;
}): React.ReactElement | null => {
	const {showJobLevelMismatch, jobLevelMismatchSchema} = useHiringProgramFormulaJobLevelMismatch({
		namePrefix,
		formulaFieldIndex,
		jobpostDropdownValue,
		isJobLevelRelatedValue
	});

	return !showJobLevelMismatch ? null : <KbInputsRenderer inputSchema={jobLevelMismatchSchema} />;
};

export default memo(HiringProgramFormulaItemJobLevelMismatchInput);
