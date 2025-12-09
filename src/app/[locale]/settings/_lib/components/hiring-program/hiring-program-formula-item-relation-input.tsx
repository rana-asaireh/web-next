import React, {memo} from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IHiringProgramFormulaItemRelationInputProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {useHiringProgramFormulaRelation} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-relation';

const HiringProgramFormulaItemRelationInput = ({
	namePrefix,
	formulaFieldIndex,
	jobseekerFields,
	fieldValue,
	subFieldValue
}: IHiringProgramFormulaItemRelationInputProps & {
	fieldValue?: string;
	subFieldValue?: string;
}): React.ReactElement | null => {
	const {relationSchema} = useHiringProgramFormulaRelation({
		namePrefix,
		formulaFieldIndex,
		jobseekerFields,
		fieldValue,
		subFieldValue
	});

	return <KbInputsRenderer inputSchema={relationSchema} />;
};

export default memo(HiringProgramFormulaItemRelationInput);
