import React from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IUseHiringProgramFormulaIsJobLevelRelatedProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {useHiringProgramFormulaIsJobLevelRelated} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-is-job-level-related';

const HiringProgramFormulaItemIsJobLevelRelatedInput = ({
	namePrefix
}: IUseHiringProgramFormulaIsJobLevelRelatedProps): React.ReactElement | null => {
	const {showIsJobLevelRelated, isJobLevelRelatedSchema} = useHiringProgramFormulaIsJobLevelRelated({
		namePrefix
	});

	return !showIsJobLevelRelated ? null : <KbInputsRenderer inputSchema={isJobLevelRelatedSchema} />;
};

export default HiringProgramFormulaItemIsJobLevelRelatedInput;
