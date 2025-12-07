import React from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IUseHiringProgramFormulaJobLevelMismatchProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {useHiringProgramFormulaJobLevelMismatch} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-job-level-mismatch';

const HiringProgramFormulaItemJobLevelMismatchInput = ({
	namePrefix
}: IUseHiringProgramFormulaJobLevelMismatchProps): React.ReactElement | null => {
	const {showJobLevelMismatch, jobLevelMismatchSchema} = useHiringProgramFormulaJobLevelMismatch({
		namePrefix
	});

	return !showJobLevelMismatch ? null : <KbInputsRenderer inputSchema={jobLevelMismatchSchema} />;
};

export default HiringProgramFormulaItemJobLevelMismatchInput;
