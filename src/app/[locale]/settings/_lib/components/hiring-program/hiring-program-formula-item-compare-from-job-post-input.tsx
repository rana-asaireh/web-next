import React, { memo } from 'react';
import { KbInputsRenderer } from '@bloovo/web-core/ui';
import { useHiringProgramFormulaCompareFromJobPost } from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-compare-from-job-post';
import { MatchingFormulaItemPath } from '@settings/_lib/models/hiring-program/hiring-program.type';

const HiringProgramFormulaItemCompareFromJobPostInput = ({
	namePrefix
}: {
	namePrefix: MatchingFormulaItemPath;
}): React.ReactElement | null => {
	const { showCompareFromJobPost, compareFromJobPostSchema } = useHiringProgramFormulaCompareFromJobPost({
		namePrefix
	});

	return !showCompareFromJobPost ? null : <KbInputsRenderer inputSchema={compareFromJobPostSchema} />;
};

export default memo(HiringProgramFormulaItemCompareFromJobPostInput);
