import React, {memo, useMemo} from 'react';
import {IHiringProgramFormulaItemPrimaryInputsProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getCandidateMatchingFormulaFieldSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import HiringProgramFormulaItemSubFieldInput from './hiring-program-formula-item-sub-field-input';
import HiringProgramFormulaItemRelationInput from './hiring-program-formula-item-relation-input';
import HiringProgramFormulaItemComparisonValuesInput from './hiring-program-formula-item-comparison-values-input';
import {formatJobseekerFieldsToKbOptions} from '@settings/_lib/utils/hiring-programs/hiring-program.utils';
import {useMatchingFormulaInputsWatchValues} from '@settings/_lib/hooks/hiring-program/use-matching-formula-inputs-watch-values';

const HiringProgramFormulaItemMatchingFormulaInputs = ({
	formulaFieldIndex,
	namePrefix,
	jobseekerFields
}: IHiringProgramFormulaItemPrimaryInputsProps): React.ReactElement => {
	const t = useTranslations('hiring_program');

	const matchingFormulaFieldOptions = useMemo(() => {
		return formatJobseekerFieldsToKbOptions(jobseekerFields);
	}, [jobseekerFields.length]);
	const matchingFormulaFieldSchema = useMemo(
		() =>
			getCandidateMatchingFormulaFieldSchema({
				t,
				formulaFieldIndex,
				options: matchingFormulaFieldOptions
			}),
		[matchingFormulaFieldOptions]
	);

	// Use custom hook for consolidated watch values
	const {fieldValue, subFieldValue, relationValue, compareFromJobPost} = useMatchingFormulaInputsWatchValues({
		namePrefix
	});

	return (
		<>
			<KbInputsRenderer inputSchema={matchingFormulaFieldSchema} />
			<HiringProgramFormulaItemSubFieldInput
				namePrefix={namePrefix}
				formulaFieldIndex={formulaFieldIndex}
				jobseekerFields={jobseekerFields}
				fieldValue={fieldValue}
				relationValue={relationValue}
			/>
			<HiringProgramFormulaItemRelationInput
				namePrefix={namePrefix}
				formulaFieldIndex={formulaFieldIndex}
				jobseekerFields={jobseekerFields}
				fieldValue={fieldValue}
				subFieldValue={subFieldValue}
			/>
			<HiringProgramFormulaItemComparisonValuesInput
				namePrefix={namePrefix}
				jobseekerFields={jobseekerFields}
				fieldValue={fieldValue}
				subFieldValue={subFieldValue}
				relationValue={relationValue}
				compareFromJobPost={compareFromJobPost}
			/>
		</>
	);
};

export default memo(HiringProgramFormulaItemMatchingFormulaInputs, (prevProps, nextProps) => {
	return (
		prevProps.jobseekerFields.length === nextProps.jobseekerFields.length &&
		prevProps.namePrefix === nextProps.namePrefix
	);
});
