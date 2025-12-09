import React from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IUseHiringProgramFormulaCompareJobPostDropdownProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {useHiringProgramFormulaCompareJobPostDropdown} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-compare-job-post-dropdown';

const HiringProgramFormulaItemCompareJobPostDropDownInput = ({
	namePrefix,
	formulaFieldIndex,
	jobseekerFields
}: IUseHiringProgramFormulaCompareJobPostDropdownProps): React.ReactElement | null => {
	const {showCompareJobPostDropdown, compareJobPostDropdownSchema} = useHiringProgramFormulaCompareJobPostDropdown({
		namePrefix,
		formulaFieldIndex,
		jobseekerFields
	});

	return !showCompareJobPostDropdown ? null : <KbInputsRenderer inputSchema={compareJobPostDropdownSchema} />;
};

export default HiringProgramFormulaItemCompareJobPostDropDownInput;
