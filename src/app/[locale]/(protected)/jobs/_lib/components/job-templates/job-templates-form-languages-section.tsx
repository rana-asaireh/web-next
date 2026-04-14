import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {getJobTemplateLanguagesInputsSchema} from '@jobs/_lib/utils/job-templates/job-templates-schema';
import {ActionIcon, Box, Divider, Flex, Stack, Text} from '@mantine/core';
import {IconTrash} from '@tabler/icons-react';
import {useLocale, useTranslations} from 'next-intl';
import React from 'react';
import {useFieldArray} from 'react-hook-form';

const JobTemplatesFormLanguagesSection = (): React.ReactNode => {
	const {append, remove, fields} = useFieldArray({name: 'languages'});
	const t = useTranslations('job_templates');
	const locale = useLocale();
	const languagesInputsSchema = getJobTemplateLanguagesInputsSchema({t, locale}).children;

	return (
		<KbListPrimaryCard>
			<Stack>
				<Text fw="bold">{t('languages_known')}</Text>
				<Divider />
				{fields.map((field, index) => (
					<Flex key={field.id} justify="space-between" align="center" gap="xl">
						<Flex mb="md" gap="md" w="100%">
							{languagesInputsSchema?.map((inputSchema) => {
								const inputName = `languages.${index}.${inputSchema.name}`;

								return (
									<Box key={inputName} flex={1}>
										<KbInputsRenderer inputSchema={{...inputSchema, name: inputName}} />
									</Box>
								);
							})}
						</Flex>
						<ActionIcon
							variant="outline"
							c={LAYOUT_COLORS.DANGER_COLOR}
							color={LAYOUT_COLORS.DANGER_COLOR}
							onClick={() => remove(index)}
							size="md"
						>
							<IconTrash />
						</ActionIcon>
					</Flex>
				))}
				<Box>
					<KbButton
						onClick={() => append({language: '', level: ''})}
						schema={{
							label: fields?.length > 0 ? t('add_more') : t('add'),
							fullWidth: false,
							variant: 'light'
						}}
					/>
				</Box>
			</Stack>
		</KbListPrimaryCard>
	);
};

export default JobTemplatesFormLanguagesSection;
