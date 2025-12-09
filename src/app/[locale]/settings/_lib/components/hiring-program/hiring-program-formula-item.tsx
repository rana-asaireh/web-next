import React, {memo, useMemo} from 'react';
import {IHiringProgramFormulaItemProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {ActionIcon, Flex, SimpleGrid, Stack} from '@mantine/core';
import {
	getCandidateMatchingFormulaFieldSchema,
	getIsInternalDataHubSchema
} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IconTrash} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import HiringProgramFormulaItemSubFieldInput from './hiring-program-formula-item-sub-field-input';
import HiringProgramFormulaItemRelationInput from './hiring-program-formula-item-relation-input';
import {formatJobseekerFieldsToKbOptions} from '@settings/_lib/utils/hiring-programs/hiring-program.utils';
import HiringProgramFormulaItemCompareFromJobPostInput from './hiring-program-formula-item-compare-from-job-post-input';
import HiringProgramFormulaItemIsRelativeInput from './hiring-program-formula-item-is-relative-input';
import HiringProgramFormulaItemCompareJobPostDropdownInput from './hiring-program-formula-item-compare-job-post-dropdown-input';
import HiringProgramFormulaItemComparisonValuesInput from './hiring-program-formula-item-comparison-values-input';
import HiringProgramFormulaItemSalaryScaleLevelInput from './hiring-program-formula-item-salary-scale-level-input';
import HiringProgramFormulaItemComparisonOrderInput from './hiring-program-formula-item-comparison-order-input';
import HiringProgramFormulaItemIsJobLevelRelatedInput from './hiring-program-formula-item-is-job-level-related-input';
import HiringProgramFormulaItemJobLevelMismatchInput from './hiring-program-formula-item-job-level-mismatch-input';

const HiringProgramFormulaItem = ({
	formulaFieldIndex,
	namePrefix,
	jobseekerFields,
	onRemove
}: IHiringProgramFormulaItemProps): React.ReactElement => {
	const t = useTranslations('hiring_program');
	const internalDataHubSchema = getIsInternalDataHubSchema({t, formulaFieldIndex});
	const matchingFormulaFieldOptions = useMemo(
		() => formatJobseekerFieldsToKbOptions(jobseekerFields),
		[jobseekerFields]
	);
	const matchingFormulaFieldSchema = getCandidateMatchingFormulaFieldSchema({
		t,
		formulaFieldIndex,
		options: matchingFormulaFieldOptions
	});

	return (
		<Stack>
			<Flex justify="space-between">
				<Flex gap="md">
					<KbInputsRenderer inputSchema={internalDataHubSchema} />
					<HiringProgramFormulaItemIsRelativeInput
						namePrefix={namePrefix}
						jobseekerFields={jobseekerFields}
					/>
					<HiringProgramFormulaItemCompareFromJobPostInput namePrefix={namePrefix} />
					<HiringProgramFormulaItemIsJobLevelRelatedInput
						namePrefix={namePrefix}
						formulaFieldIndex={formulaFieldIndex}
					/>
				</Flex>
				<ActionIcon
					variant="outline"
					c={LAYOUT_COLORS.DANGER_COLOR}
					color={LAYOUT_COLORS.DANGER_COLOR}
					onClick={onRemove}
					size="md"
				>
					<IconTrash />
				</ActionIcon>
			</Flex>
			<SimpleGrid cols={4}>
				<KbInputsRenderer inputSchema={matchingFormulaFieldSchema} />
				<HiringProgramFormulaItemSubFieldInput
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
					jobseekerFields={jobseekerFields}
				/>
				<HiringProgramFormulaItemRelationInput
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
					jobseekerFields={jobseekerFields}
				/>
				<HiringProgramFormulaItemComparisonValuesInput
					namePrefix={namePrefix}
					jobseekerFields={jobseekerFields}
				/>
				<HiringProgramFormulaItemCompareJobPostDropdownInput
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
					jobseekerFields={jobseekerFields}
				/>
				<HiringProgramFormulaItemSalaryScaleLevelInput
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
				/>
				<HiringProgramFormulaItemComparisonOrderInput
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
				/>
				<HiringProgramFormulaItemJobLevelMismatchInput
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
				/>
			</SimpleGrid>
		</Stack>
	);
};

export default memo(HiringProgramFormulaItem);
