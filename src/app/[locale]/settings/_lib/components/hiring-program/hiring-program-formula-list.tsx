import React, {Fragment} from 'react';
import {Stack, Box, Divider} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import {useHiringProgramFormulaList} from '@settings/_lib/hooks/hiring-program/use-hiring-program-formula-list';
import HiringProgramFormulaItem from './hiring-program-formula-item';
import {MatchingFormulaItemPath} from '@settings/_lib/models/hiring-program/hiring-program.interface';

const HiringProgramFormulaList = (): React.ReactElement => {
	const t = useTranslations('hiring_program');
	const {formulaFields, jobseekerFields, handleAddFormula, handleRemoveFormula} = useHiringProgramFormulaList();

	return (
		<Stack gap="md">
			{formulaFields.map((field, index) => (
				<Fragment key={field.id}>
					<HiringProgramFormulaItem
						formulaFieldIndex={index}
						namePrefix={`matching_formula.${index}` as MatchingFormulaItemPath}
						jobseekerFields={jobseekerFields}
						onRemove={() => handleRemoveFormula(index)}
					/>
					<Divider />
				</Fragment>
			))}

			<Box w={{base: '100%', md: 'fit-content'}}>
				<KbButton
					schema={{
						label: t('add_candidate_formula'),
						leftSection: <IconPlus size={20} stroke={2} />
					}}
					onClick={handleAddFormula}
				/>
			</Box>
		</Stack>
	);
};

export default HiringProgramFormulaList;
