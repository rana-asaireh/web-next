import React from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IUseHiringProgramFormulaCompareFromJobPostProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {useHiringProgramFormulaCompareFromJobPost} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-compare-from-job-post';

const HiringProgramFormulaItemCompareFromJobPostInput = ({
	namePrefix
}: IUseHiringProgramFormulaCompareFromJobPostProps): React.ReactElement | null => {
	const {showCompareFromJobPost, compareFromJobPostSchema} = useHiringProgramFormulaCompareFromJobPost({
		namePrefix
	});

	return !showCompareFromJobPost ? null : <KbInputsRenderer inputSchema={compareFromJobPostSchema} />;
};

export default HiringProgramFormulaItemCompareFromJobPostInput;
