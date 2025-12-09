import React, {memo} from 'react';
import {IHiringProgramFormulaItemProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {Flex, SimpleGrid, Stack} from '@mantine/core';
import HiringProgramFormulaItemConfigurationInputs from './hiring-program-formula-item-configuration-inputs';
import HiringProgramFormulaItemMatchingFormulaInputs from './hiring-program-formula-item-matching-formula-inputs';
import HiringProgramFormulaItemJobPostConfigurationInputs from './hiring-program-formula-item-job-post-configuration-inputs';

const HiringProgramFormulaItem = ({
	formulaFieldIndex,
	namePrefix,
	jobseekerFields,
	onRemove
}: IHiringProgramFormulaItemProps): React.ReactElement => {
	return (
		<Stack>
			<Flex justify="space-between">
				<HiringProgramFormulaItemConfigurationInputs
					formulaFieldIndex={formulaFieldIndex}
					namePrefix={namePrefix}
					jobseekerFields={jobseekerFields}
					onRemove={onRemove}
				/>
			</Flex>
			<SimpleGrid cols={4}>
				<HiringProgramFormulaItemMatchingFormulaInputs
					formulaFieldIndex={formulaFieldIndex}
					namePrefix={namePrefix}
					jobseekerFields={jobseekerFields}
				/>
				<HiringProgramFormulaItemJobPostConfigurationInputs
					formulaFieldIndex={formulaFieldIndex}
					namePrefix={namePrefix}
					jobseekerFields={jobseekerFields}
				/>
			</SimpleGrid>
		</Stack>
	);
};

export default memo(HiringProgramFormulaItem);
