import React, {Fragment} from 'react';
import {Stack, Box, Divider} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import {MatchingFormulaItemPath} from '@settings/_lib/models/hiring-program/hiring-program.type';
import {useFieldArray} from 'react-hook-form';
import {IHiringProgramFormData} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {DEFAULT_MATCHING_FORMULA} from '@settings/_lib/constants/hiring-program.constants';
import HiringProgramFormulaFormBuilderItem from './hiring-program-formula-item';

const HiringProgramFormulaFormBuilderList = (): React.ReactElement => {
	const t = useTranslations('hiring_program');
	const {
		fields: formulaFields,
		append,
		remove
	} = useFieldArray<IHiringProgramFormData>({
		name: 'matching_formula'
	});

	return (
		<Stack gap="md">
			{formulaFields.map((field, index) => (
				<Fragment key={field.id}>
					<HiringProgramFormulaFormBuilderItem
						formulaFieldIndex={index}
						namePrefix={`matching_formula.${index}` as MatchingFormulaItemPath}
						onRemove={() => remove(index)}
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
					onClick={() => append({...DEFAULT_MATCHING_FORMULA})}
				/>
			</Box>
		</Stack>
	);
};

export default HiringProgramFormulaFormBuilderList;
