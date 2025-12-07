import React from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IUseHiringProgramFormulaIsRelativeProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {useHiringProgramFormulaIsRelative} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-is-relative';

const HiringProgramFormulaItemIsRelativeInput = ({
	namePrefix,
	jobseekerFields
}: IUseHiringProgramFormulaIsRelativeProps): React.ReactElement | null => {
	const {showIsRelative, isRelativeSchema} = useHiringProgramFormulaIsRelative({
		namePrefix,
		jobseekerFields
	});

	return !showIsRelative ? null : <KbInputsRenderer inputSchema={isRelativeSchema} />;
};

export default HiringProgramFormulaItemIsRelativeInput;
