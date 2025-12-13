import React, {memo} from 'react';
import {IHiringProgramFormulaItemProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {ActionIcon, Flex, SimpleGrid, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IconTrash} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getIsInternalDataHubSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import GenericFormulaInput from './hiring-program-formula-item-generic-input';
import {useHiringProgramFormulaField} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-field';
import {useHiringProgramFormulaSubField} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-sub-field';
import {useHiringProgramFormulaRelation} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-relation';
import {useHiringProgramFormulaComparisonValues} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-comparison-values';
import {useHiringProgramFormulaCompareJobPostDropdown} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-compare-job-post-dropdown';
import {useHiringProgramFormulaSalaryScaleLevel} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-salary-scale-level';
import {useHiringProgramFormulaComparisonOrder} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-comparison-order';
import {useHiringProgramFormulaJobLevelMismatch} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-job-level-mismatch';
import {useHiringProgramFormulaIsRelative} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-is-relative';
import {useHiringProgramFormulaCompareFromJobPost} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-compare-from-job-post';
import {useHiringProgramFormulaIsJobLevelRelated} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-is-job-level-related';
import HiringProgramFormulaResetItem from './hiring-program-formula-item-reset';

const HiringProgramFormulaItem = ({
	formulaFieldIndex,
	namePrefix,
	jobseekerFields,
	onRemove
}: IHiringProgramFormulaItemProps): React.ReactElement => {
	const t = useTranslations('hiring_program');
	// Schema for internal data hub checkbox
	const internalDataHubSchema = getIsInternalDataHubSchema({t, formulaFieldIndex});

	return (
		<Stack>
			{/* Reset component - handles field dependency resets (side-effect only) */}
			<HiringProgramFormulaResetItem
				namePrefix={namePrefix}
				formulaFieldIndex={formulaFieldIndex}
				jobseekerFields={jobseekerFields}
			/>
			{/* Configuration Row */}
			<Flex justify="space-between">
				<Flex gap="md">
					<KbInputsRenderer inputSchema={internalDataHubSchema} />
					<GenericFormulaInput
						namePrefix={namePrefix}
						formulaFieldIndex={formulaFieldIndex}
						jobseekerFields={jobseekerFields}
						useHook={useHiringProgramFormulaIsRelative}
					/>
					<GenericFormulaInput
						namePrefix={namePrefix}
						formulaFieldIndex={formulaFieldIndex}
						jobseekerFields={jobseekerFields}
						useHook={useHiringProgramFormulaCompareFromJobPost}
					/>
					<GenericFormulaInput
						namePrefix={namePrefix}
						formulaFieldIndex={formulaFieldIndex}
						jobseekerFields={jobseekerFields}
						useHook={useHiringProgramFormulaIsJobLevelRelated}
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

			{/* Inputs Grid */}
			<SimpleGrid cols={4}>
				{/* Matching Formula Inputs */}
				{/* 1. Main Field: Selects the jobseeker field */}
				<GenericFormulaInput
					useHook={useHiringProgramFormulaField}
					formulaFieldIndex={formulaFieldIndex}
					jobseekerFields={jobseekerFields}
					namePrefix={namePrefix}
				/>
				{/* 2. Sub Field: Selects specific child field for composite types */}
				<GenericFormulaInput
					useHook={useHiringProgramFormulaSubField}
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
					jobseekerFields={jobseekerFields}
				/>
				{/* 3. Relation: Operator for comparison */}
				<GenericFormulaInput
					useHook={useHiringProgramFormulaRelation}
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
					jobseekerFields={jobseekerFields}
				/>
				{/* 4. Comparison Values: The value(s) to compare against */}
				<GenericFormulaInput
					useHook={useHiringProgramFormulaComparisonValues}
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
					jobseekerFields={jobseekerFields}
				/>

				{/* Job Post Configuration Inputs */}
				{/* 5. Job Post Dropdown: Selects a field from the Job Post to compare with */}
				<GenericFormulaInput
					useHook={useHiringProgramFormulaCompareJobPostDropdown}
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
					jobseekerFields={jobseekerFields}
				/>
				{/* 6. Salary Scale Level: Specific level selection if comparing against Salary Scale Units */}
				<GenericFormulaInput
					useHook={useHiringProgramFormulaSalaryScaleLevel}
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
					jobseekerFields={jobseekerFields}
				/>
				{/* 7. Comparison Order: Order validation for ordered dropdowns */}
				<GenericFormulaInput
					useHook={useHiringProgramFormulaComparisonOrder}
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
					jobseekerFields={jobseekerFields}
				/>
				{/* 8. Job Level Mismatch: Handling mismatch tolerance when comparing job levels */}
				<GenericFormulaInput
					useHook={useHiringProgramFormulaJobLevelMismatch}
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
					jobseekerFields={jobseekerFields}
				/>
			</SimpleGrid>
		</Stack>
	);
};

export default memo(HiringProgramFormulaItem);
