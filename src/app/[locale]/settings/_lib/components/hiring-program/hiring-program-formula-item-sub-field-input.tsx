import React from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IHiringProgramFormulaItemSubFieldInputProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {useHiringProgramFormulaSubField} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-sub-field';

const HiringProgramFormulaItemSubFieldInput = ({
	namePrefix,
	jobseekerFields
}: IHiringProgramFormulaItemSubFieldInputProps): React.ReactElement | null => {
	const {showSubField, subFieldSchema} = useHiringProgramFormulaSubField({
		namePrefix,
		jobseekerFields
	});

	return !showSubField ? null : <KbInputsRenderer inputSchema={subFieldSchema} />;
};

export default HiringProgramFormulaItemSubFieldInput;
