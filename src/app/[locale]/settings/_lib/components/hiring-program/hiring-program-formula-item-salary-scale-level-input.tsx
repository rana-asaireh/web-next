import React, { memo } from 'react';
import { KbInputsRenderer } from '@bloovo/web-core/ui';
import { IUseHiringProgramFormulaSalaryScaleLevelProps } from '@settings/_lib/models/hiring-program/hiring-program.interface';
import { useHiringProgramFormulaSalaryScaleLevel } from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-salary-scale-level';

const HiringProgramFormulaItemSalaryScaleLevelInput = ({
	namePrefix,
	formulaFieldIndex
}: IUseHiringProgramFormulaSalaryScaleLevelProps): React.ReactElement | null => {
	const { showSalaryScaleLevel, salaryScaleLevelSchema } = useHiringProgramFormulaSalaryScaleLevel({
		namePrefix,
		formulaFieldIndex
	});

	return !showSalaryScaleLevel ? null : <KbInputsRenderer inputSchema={salaryScaleLevelSchema} />;
};

export default memo(HiringProgramFormulaItemSalaryScaleLevelInput);
