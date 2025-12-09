import React, {memo} from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IUseHiringProgramFormulaIsJobLevelRelatedProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {useHiringProgramFormulaIsJobLevelRelated} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-is-job-level-related';

const HiringProgramFormulaItemIsJobLevelRelatedInput = ({
	namePrefix,
	formulaFieldIndex,
	jobpostDropdownValue
}: IUseHiringProgramFormulaIsJobLevelRelatedProps & {
	jobpostDropdownValue?: string;
}): React.ReactElement | null => {
	const {showIsJobLevelRelated, isJobLevelRelatedSchema} = useHiringProgramFormulaIsJobLevelRelated({
		namePrefix,
		formulaFieldIndex,
		jobpostDropdownValue
	});

	return !showIsJobLevelRelated ? null : <KbInputsRenderer inputSchema={isJobLevelRelatedSchema} />;
};

export default memo(HiringProgramFormulaItemIsJobLevelRelatedInput);
