import React, {memo} from 'react';
import {
	IHiringProgramFormulaItemProps,
	IHiringProgramFormData
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {ActionIcon, Flex, SimpleGrid, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IconTrash} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getIsInternalDataHubSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {useFormContext} from 'react-hook-form';
import GenericFormulaInput from './hiring-program-formula-item-generic-input';
import {useHiringProgramFormulaField} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-field';
import {useHiringProgramFormulaSubField} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-sub-field';
import {useHiringProgramFormulaRelation} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-relation';
import {useHiringProgramFormulaCompareJobPostDropdown} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-compare-job-post-dropdown';
import {useHiringProgramFormulaSalaryScaleLevel} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-salary-scale-level';
import {useHiringProgramFormulaComparisonOrder} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-comparison-order';
import {useHiringProgramFormulaJobLevelMismatch} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-job-level-mismatch';
import {useHiringProgramFormulaIsRelative} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-is-relative';
import {useHiringProgramFormulaCompareFromJobPost} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-compare-from-job-post';
import {useHiringProgramFormulaIsJobLevelRelated} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-is-job-level-related';
import HiringProgramFormulaComparisonValues from './hiring-program-formula-comparison-values';
import {isHasValueRelation} from '@settings/_lib/utils/hiring-programs/hiring-program.utils';

const HiringProgramFormulaFormBuilderItem = ({
	formulaFieldIndex,
	namePrefix,
	onRemove
}: IHiringProgramFormulaItemProps): React.ReactElement => {
	const t = useTranslations('hiring_program');
	const {setValue, getValues} = useFormContext<IHiringProgramFormData>();
	// Schema for internal data hub checkbox
	const internalDataHubSchema = getIsInternalDataHubSchema({t, formulaFieldIndex});

	/**
	 * Reset relation field if current value is not '$hasValue'.
	 * This preserves '$hasValue' selection since it's valid for all field types.
	 */
	const resetRelationIfNeeded = () => {
		const currentRelation = getValues(`${namePrefix}.relation`);
		if (!isHasValueRelation(currentRelation)) {
			setValue(`${namePrefix}.relation`, '');
		}
	};

	/**
	 * Handler for main field change.
	 * Resets: sub_field, relation (if not $hasValue), and comparison values.
	 */
	const handleFieldChange = () => {
		setValue(`${namePrefix}.sub_field`, '');
		resetRelationIfNeeded();
		setValue(`${namePrefix}.value`, []);
	};

	/**
	 * Handler for sub-field change.
	 * Resets: relation (if not $hasValue) and comparison values.
	 */
	const handleSubFieldChange = () => {
		resetRelationIfNeeded();
		setValue(`${namePrefix}.value`, []);
	};

	return (
		<Stack>
			{/* Configuration Row */}
			<Flex justify="space-between">
				<Flex gap="md" direction={{base: 'column', sm: 'row'}}>
					<KbInputsRenderer inputSchema={internalDataHubSchema} />
					<GenericFormulaInput
						namePrefix={namePrefix}
						formulaFieldIndex={formulaFieldIndex}
						useHook={useHiringProgramFormulaIsRelative}
					/>
					<GenericFormulaInput
						namePrefix={namePrefix}
						formulaFieldIndex={formulaFieldIndex}
						useHook={useHiringProgramFormulaCompareFromJobPost}
					/>
					<GenericFormulaInput
						namePrefix={namePrefix}
						formulaFieldIndex={formulaFieldIndex}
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
			<SimpleGrid cols={{lg: 3, md: 2, base: 1}} style={{alignItems: 'baseline'}}>
				{/* Matching Formula Inputs */}
				{/* 1. Main Field: Selects the jobseeker field */}
				<GenericFormulaInput
					useHook={useHiringProgramFormulaField}
					formulaFieldIndex={formulaFieldIndex}
					namePrefix={namePrefix}
					onInputChange={handleFieldChange}
				/>
				{/* 2. Sub Field: Selects specific child field for composite types */}
				<GenericFormulaInput
					useHook={useHiringProgramFormulaSubField}
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
					onInputChange={handleSubFieldChange}
				/>
				{/* 3. Relation: Operator for comparison */}
				<GenericFormulaInput
					useHook={useHiringProgramFormulaRelation}
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
				/>
				{/* 4. Comparison Values: The value(s) to compare against */}
				<HiringProgramFormulaComparisonValues namePrefix={namePrefix} formulaFieldIndex={formulaFieldIndex} />
			</SimpleGrid>
			{/* Job Post Configuration Inputs */}
			<SimpleGrid cols={{lg: 3, md: 2, base: 1}} style={{alignItems: 'baseline'}}>
				{/* 5. Job Post Dropdown: Selects a field from the Job Post to compare with */}
				<GenericFormulaInput
					useHook={useHiringProgramFormulaCompareJobPostDropdown}
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
				/>
				{/* 6. Salary Scale Level: Specific level selection if comparing against Salary Scale Units */}
				<GenericFormulaInput
					useHook={useHiringProgramFormulaSalaryScaleLevel}
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
				/>
				{/* 7. Comparison Order: Order validation for ordered dropdowns */}
				<GenericFormulaInput
					useHook={useHiringProgramFormulaComparisonOrder}
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
				/>
				{/* 8. Job Level Mismatch: Handling mismatch tolerance when comparing job levels */}
				<GenericFormulaInput
					useHook={useHiringProgramFormulaJobLevelMismatch}
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
				/>
			</SimpleGrid>
		</Stack>
	);
};

export default memo(HiringProgramFormulaFormBuilderItem);
