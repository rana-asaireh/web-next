import React, { memo } from 'react';
import { KbInputsRenderer } from '@bloovo/web-core/ui';
import { useHiringProgramFormulaIsRelative } from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-is-relative';
import { IJobseekerField } from '@settings/_lib/models/hiring-program/hiring-program.interface';
import { MatchingFormulaItemPath } from '@settings/_lib/models/hiring-program/hiring-program.type';

const HiringProgramFormulaItemIsRelativeInput = ({
	namePrefix,
	jobseekerFields
}: {
	namePrefix: MatchingFormulaItemPath;
	jobseekerFields: IJobseekerField[];
}): React.ReactElement | null => {
	const { showIsRelative, isRelativeSchema } = useHiringProgramFormulaIsRelative({
		namePrefix,
		jobseekerFields
	});

	return !showIsRelative ? null : <KbInputsRenderer inputSchema={isRelativeSchema} />;
};

export default memo(HiringProgramFormulaItemIsRelativeInput);
