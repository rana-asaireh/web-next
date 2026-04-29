import {Box, Divider, Stack} from '@mantine/core';
import React from 'react';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer, KbButton, KbCheckboxCardWrapper} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import {useDisclosure} from '@mantine/hooks';
import {EvaluationFormListAddCategoryModal} from './evaluation-form-list-add-category-modal';
import {IEvaluationFormCategorySectionProps} from '@settings/_lib/models/evaluation-form.interface';

export const EvaluationFormListCategorySelection: React.FC<IEvaluationFormCategorySectionProps> = ({
	categorySelectionSchema,
	addCategory,
	onCategoryChange
}) => {
	const [opened, {open, close}] = useDisclosure(false);
	const t = useTranslations('evaluation_form');

	return (
		<>
			<Stack>
				<KbCheckboxCardWrapper>
					<KbInputsRenderer inputSchema={categorySelectionSchema} onInputChange={onCategoryChange} />
				</KbCheckboxCardWrapper>
				<Divider my="sm" />
				<Box maw="auto" w={{base: '100%', md: 'fit-content'}}>
					<KbButton
						schema={{
							label: t('add_new_category'),
							variant: 'light',
							size: 'lg',
							leftSection: <IconPlus size={20} stroke={2} />
						}}
						onClick={open}
					/>
				</Box>
			</Stack>
			<EvaluationFormListAddCategoryModal opened={opened} onClose={close} onAddCategory={addCategory} />
		</>
	);
};
