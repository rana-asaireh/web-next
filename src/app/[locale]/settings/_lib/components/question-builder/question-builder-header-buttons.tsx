'use client';

import {Box, Flex} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {QUESTION_BUILDER_API} from '@settings/_lib/constants/api';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {IconPlus} from '@tabler/icons-react';
import {IQuestionBuilderHeaderButtonsProps} from '@settings/_lib/models/question-builder/question-builder.interface';
import {QUESTIONS_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.questions-builder.permssions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';

const QuestionBuilderHeaderButtons = ({onClickCreateButton}: IQuestionBuilderHeaderButtonsProps): React.ReactNode => {
	const t = useTranslations('question_builder');

	return (
		<Flex
			gap="sm"
			align="flex-start"
			justify={{base: 'flex-start', lg: 'flex-end'}}
			wrap={{base: 'wrap', md: 'nowrap'}}
			mb="sm"
			w="100%"
		>
			<Box
				w={{
					base: '100%',
					sm: '50%',
					md: 166
				}}
				miw={100}
			>
				<DropdownStatusSearch revalidateApiKey={QUESTION_BUILDER_API.LIST} name="status" />
			</Box>
			<KbProtected {...QUESTIONS_BUILDER_PERMISSIONS.canCreateQuestionsBuilder()}>
				<Box w={{base: '100%', lg: 'auto'}}>
					<KbButton
						schema={{
							label: t('add_new_button'),
							leftSection: <IconPlus size={20} stroke={2} />,
							size: 'lg'
						}}
						onClick={onClickCreateButton}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};

export default QuestionBuilderHeaderButtons;
