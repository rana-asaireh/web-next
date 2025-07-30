import {ReactNode} from 'react';

import {useFieldArray} from 'react-hook-form';
import {
	ActionIcon,
	Box,
	Card,
	Grid,
	GridCol,
	Stack,
	Title,
	Space
} from '@mantine/core';
import {IconPlus, IconTrash} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import useSubmitJobSkills from './hooks/use-submit-job-skills';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {getJobSkillsSchema} from '@jobs/_lib/schemas/job-submit-schema/job-submit-schema';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import useUserLookupType from '@core-adapter/_lib/hooks/use-lookup-type';

const SubmitJobSkills = (): ReactNode => {
	const t = useTranslations('jobs');
	const {append, fields, remove} = useFieldArray({name: 'skills'});

	const {lookupType} = useUserLookupType();
	const schema = getJobSkillsSchema({t, lookupType});
	const {getFieldArray, syncFieldState} = useSubmitJobSkills();
	const {title, children: schemaFields} = schema;

	return (
		<Card style={{overflow: 'visible'}} className="radius-0">
			<Title mb={'sm'} order={6}>
				{title}
			</Title>
			<Stack>
				{fields.map((field, index) => {
					return (
						<Grid key={field.id}>
							{['skill', 'level'].map((key, inputIndex) => (
								<GridCol span={{lg: 5.62, xl: 5.7}} key={key}>
									<KbInputsRenderer
										inputSchema={getFieldArray({
											schema: schemaFields?.[inputIndex],
											index,
											key,
											t
										})}
										onInputChange={() =>
											syncFieldState({index, key})
										}
									></KbInputsRenderer>
								</GridCol>
							))}
							<GridCol span={{lg: 0.2, xl: 0.2}}>
								<Space h="lg" mt="3px" />
								<ActionIcon
									variant="outline"
									c={LAYOUT_COLORS.DANGER_COLOR}
									color={LAYOUT_COLORS.DANGER_COLOR}
									onClick={() => {
										remove(index);
									}}
									size="md"
									w="100%"
								>
									<IconTrash></IconTrash>
								</ActionIcon>
							</GridCol>
						</Grid>
					);
				})}
			</Stack>
			<Box mt="md" w={{sm: '100%', lg: 'fit-content'}}>
				<KbButton
					schema={{
						label: t('add_new'),
						variant: 'default',
						leftSection: <IconPlus />,
						fullWidth: true
					}}
					onClick={() => append({skill: '', level: ''})}
				/>
			</Box>
		</Card>
	);
};

export default SubmitJobSkills;
