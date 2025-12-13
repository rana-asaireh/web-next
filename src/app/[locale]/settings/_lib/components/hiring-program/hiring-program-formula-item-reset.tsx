import React, { memo } from 'react';
import { useHiringProgramFormulaReset } from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-reset';
import { IHiringProgramFormulaItemResetProps } from '@settings/_lib/models/hiring-program/hiring-program.interface';

/**
 * Side-effect component that handles field reset cascades for hiring program formula items
 *
 * @description This component uses the useHiringProgramFormulaReset hook to automatically
 * reset dependent fields when parent fields change. It renders nothing (returns null).
 */
const HiringProgramFormulaResetItem = ({
	formulaFieldIndex,
	namePrefix,
	jobseekerFields
}: IHiringProgramFormulaItemResetProps): React.ReactNode => {
	// Use the custom hook to handle all reset logic
	useHiringProgramFormulaReset({
		formulaFieldIndex,
		namePrefix,
		jobseekerFields
	});

	// Side-effect only component - no UI
	return null;
};

export default memo(HiringProgramFormulaResetItem);
