import React, {memo} from 'react';
import {IHiringProgramFormulaItemHeaderControlsProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {ActionIcon, Flex} from '@mantine/core';
import {getIsInternalDataHubSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IconTrash} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import HiringProgramFormulaItemIsRelativeInput from './hiring-program-formula-item-is-relative-input';
import HiringProgramFormulaItemCompareFromJobPostInput from './hiring-program-formula-item-compare-from-job-post-input';
import HiringProgramFormulaItemIsJobLevelRelatedInput from './hiring-program-formula-item-is-job-level-related-input';
import {useConfigurationInputsWatchValues} from '@settings/_lib/hooks/hiring-program/use-configuration-inputs-watch-values';

const HiringProgramFormulaItemConfigurationInputs = ({
	formulaFieldIndex,
	namePrefix,
	jobseekerFields,
	onRemove
}: IHiringProgramFormulaItemHeaderControlsProps): React.ReactElement => {
	const t = useTranslations('hiring_program');
	const internalDataHubSchema = getIsInternalDataHubSchema({t, formulaFieldIndex});

	// Use custom hook for consolidated watch values
	const {fieldValue, subFieldValue, relationValue, jobpostDropdownValue} = useConfigurationInputsWatchValues({
		namePrefix
	});

	return (
		<>
			<Flex gap="md">
				<KbInputsRenderer inputSchema={internalDataHubSchema} />
				<HiringProgramFormulaItemIsRelativeInput
					namePrefix={namePrefix}
					jobseekerFields={jobseekerFields}
					fieldValue={fieldValue}
					subFieldValue={subFieldValue}
				/>
				<HiringProgramFormulaItemCompareFromJobPostInput
					namePrefix={namePrefix}
					relationValue={relationValue}
				/>
				<HiringProgramFormulaItemIsJobLevelRelatedInput
					namePrefix={namePrefix}
					formulaFieldIndex={formulaFieldIndex}
					jobpostDropdownValue={jobpostDropdownValue}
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
		</>
	);
};

export default memo(HiringProgramFormulaItemConfigurationInputs);
