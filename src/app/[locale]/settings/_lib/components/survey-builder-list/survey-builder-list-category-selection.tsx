import {Box, Divider, Stack} from '@mantine/core';
import React from 'react';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer, KbButton} from '@bloovo/web-core/ui';
import classes from './styles/survey-builder-list-category-selection.module.css';
import {IconPlus} from '@tabler/icons-react';
import {SurveyBuilderListCategorySelectionLoading} from './survey-builder-list-category-selection-loading';
import {useDisclosure} from '@mantine/hooks';
import {SurveyBuilderListAddCategoryModal} from './survey-builder-list-add-category-modal';
import {ISurveyBuilderListCategorySelectionProps} from '@settings/_lib/models/survey-builder-list.interface';

export const SurveyBuilderListCategorySelection: React.FC<
	ISurveyBuilderListCategorySelectionProps
> = ({isLoadingMainCategories, categorySelectionSchema, addCategory}) => {
	const [opened, {open, close}] = useDisclosure(false);
	const t = useTranslations('survey_builder_list');

	return (
		<>
			<Stack>
				<Box className={classes.checkboxGrid}>
					{isLoadingMainCategories ? (
						<SurveyBuilderListCategorySelectionLoading />
					) : (
						<KbInputsRenderer
							inputSchema={categorySelectionSchema}
						/>
					)}
				</Box>
				<Divider my="sm" />
				<Box maw="auto" w={{base: '100%', md: 'fit-content'}}>
					<KbButton
						schema={{
							label: t('add_new_category'),
							variant: 'light',
							size: 'lg',
							disabled: isLoadingMainCategories,
							leftSection: <IconPlus size={20} stroke={2} />
						}}
						onClick={open}
					/>
				</Box>
			</Stack>
			<SurveyBuilderListAddCategoryModal
				opened={opened}
				onClose={close}
				onAddCategory={addCategory}
			/>
		</>
	);
};
