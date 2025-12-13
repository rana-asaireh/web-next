import React, { memo } from 'react';
import { KbInputsRenderer } from '@bloovo/web-core/ui';
import { IHiringProgramFormulaItemFieldInputProps } from '@settings/_lib/models/hiring-program/hiring-program.interface';
import { useHiringProgramFormulaField } from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-field';

const HiringProgramFormulaItemFieldInput = ({
	namePrefix,
	formulaFieldIndex,
	jobseekerFields
}: IHiringProgramFormulaItemFieldInputProps): React.ReactElement | null => {
	const { matchingFormulaFieldSchema } = useHiringProgramFormulaField({
		namePrefix,
		formulaFieldIndex,
		jobseekerFields
	});

	return <KbInputsRenderer inputSchema={matchingFormulaFieldSchema} />;
};

export default memo(HiringProgramFormulaItemFieldInput);
