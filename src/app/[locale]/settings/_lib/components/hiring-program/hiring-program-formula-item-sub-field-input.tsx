import React, { memo } from 'react';
import { KbInputsRenderer } from '@bloovo/web-core/ui';
import { IHiringProgramFormulaItemSubFieldInputProps } from '@settings/_lib/models/hiring-program/hiring-program.interface';
import { useHiringProgramFormulaSubField } from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-sub-field';

const HiringProgramFormulaItemSubFieldInput = ({
	namePrefix,
	formulaFieldIndex,
	jobseekerFields
}: IHiringProgramFormulaItemSubFieldInputProps): React.ReactElement | null => {
	const { showSubField, subFieldSchema } = useHiringProgramFormulaSubField({
		namePrefix,
		formulaFieldIndex,
		jobseekerFields
	});

	return !showSubField ? null : <KbInputsRenderer inputSchema={subFieldSchema} />;
};

export default memo(HiringProgramFormulaItemSubFieldInput);
