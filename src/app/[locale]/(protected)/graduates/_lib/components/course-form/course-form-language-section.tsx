import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import KbCardFormWrapperWithTitle from '@core-adapter/_lib/components/kb-card-form-wrapper-with-title/kb-card-form-wrapper-with-title';
import {getCourseLanguagesInputsSchema} from '@graduates/_lib/utils/courses.schema';
import {ActionIcon, Box, Flex, InputError} from '@mantine/core';
import {IconTrash} from '@tabler/icons-react';
import {useLocale, useTranslations} from 'next-intl';
import React from 'react';
import {useFieldArray} from 'react-hook-form';

const CourseFormLanguagesSection = (): React.ReactNode => {
	const {append, remove, fields} = useFieldArray({name: 'preferable.languages'});
	const t = useTranslations('courses');
	const locale = useLocale();
	const languagesInputsSchema = getCourseLanguagesInputsSchema({t, locale}).children;

	return (
		<KbCardFormWrapperWithTitle title={t('languages')}>
			<Box p="md">
				{fields.map((field, index) => (
					<Flex key={field.id} justify="space-between" align="center" gap="xl">
						<Flex mb="md" gap="md" w="100%">
							{languagesInputsSchema?.map((inputSchema) => {
								const inputName = `preferable.languages.${index}.${inputSchema.name}`;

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
				<InputError id="preferable.languages" />
				<Box mt="md">
					<KbButton
						onClick={() => append({language: '', level: ''})}
						schema={{
							label: fields?.length > 0 ? t('add_more') : t('add'),
							fullWidth: false,
							variant: 'light'
						}}
					/>
				</Box>
			</Box>
		</KbCardFormWrapperWithTitle>
	);
};

export default CourseFormLanguagesSection;
