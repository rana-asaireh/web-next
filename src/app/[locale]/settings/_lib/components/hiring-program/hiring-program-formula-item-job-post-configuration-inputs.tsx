import React, {memo} from 'react';
import {IHiringProgramFormulaItemSecondaryInputsProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import HiringProgramFormulaItemCompareJobPostDropdownInput from './hiring-program-formula-item-compare-job-post-dropdown-input';
import HiringProgramFormulaItemSalaryScaleLevelInput from './hiring-program-formula-item-salary-scale-level-input';
import HiringProgramFormulaItemComparisonOrderInput from './hiring-program-formula-item-comparison-order-input';
import HiringProgramFormulaItemJobLevelMismatchInput from './hiring-program-formula-item-job-level-mismatch-input';
import {useJobPostConfigurationInputsWatchValues} from '@settings/_lib/hooks/hiring-program/use-job-post-configuration-inputs-watch-values';

const HiringProgramFormulaItemJobPostConfigurationInputs = ({
	formulaFieldIndex,
	namePrefix,
	jobseekerFields
}: IHiringProgramFormulaItemSecondaryInputsProps): React.ReactElement => {
	// Use custom hook for consolidated watch values
	const {fieldValue, subFieldValue, compareFromJobPost, jobpostDropdownValue, isJobLevelRelatedValue} =
		useJobPostConfigurationInputsWatchValues({namePrefix});

	return (
		<>
			<HiringProgramFormulaItemCompareJobPostDropdownInput
				namePrefix={namePrefix}
				formulaFieldIndex={formulaFieldIndex}
				jobseekerFields={jobseekerFields}
				fieldValue={fieldValue}
				subFieldValue={subFieldValue}
				compareFromJobPost={compareFromJobPost}
			/>
			<HiringProgramFormulaItemSalaryScaleLevelInput
				namePrefix={namePrefix}
				formulaFieldIndex={formulaFieldIndex}
				jobpostDropdownValue={jobpostDropdownValue}
			/>
			<HiringProgramFormulaItemComparisonOrderInput
				namePrefix={namePrefix}
				formulaFieldIndex={formulaFieldIndex}
				jobpostDropdownValue={jobpostDropdownValue}
			/>
			<HiringProgramFormulaItemJobLevelMismatchInput
				namePrefix={namePrefix}
				formulaFieldIndex={formulaFieldIndex}
				jobpostDropdownValue={jobpostDropdownValue}
				isJobLevelRelatedValue={isJobLevelRelatedValue}
			/>
		</>
	);
};

export default memo(HiringProgramFormulaItemJobPostConfigurationInputs);
