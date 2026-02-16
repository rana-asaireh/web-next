import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {getCourseLanguagesInputsSchema, getCourseVisibilitySchema} from '@courses/_lib/utils/courses.schema';
import {ActionIcon, Box, Flex, Stack} from '@mantine/core';
import {IconTrash} from '@tabler/icons-react';
import {useLocale, useTranslations} from 'next-intl';
import React from 'react';
import {useFieldArray} from 'react-hook-form';
import CardWrapperWithTitle from '../card-wrapper-with-title/card-wrapper-with-title';

const CourseFormLanguagesSection = (): React.ReactNode => {
	const {append, remove, fields} = useFieldArray({name: 'languages'});
	const t = useTranslations('courses');
	const locale = useLocale();
	const languagesInputsSchema = getCourseLanguagesInputsSchema({t, locale}).children;

	return (
		<CardWrapperWithTitle
			title={t('languages')}
			cardActions={<KbInputsRenderer inputSchema={getCourseVisibilitySchema({t})} />}
		>
			<Stack p="md">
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
		</CardWrapperWithTitle>
	);
};

export default CourseFormLanguagesSection;
