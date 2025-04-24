'use client';

import JbButton from '@/core/ui/components/jb-button/jb-button';
import {Flex, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {getAddNewJobTemplateButtonSchema} from '@settings/_lib/utils/job-templates-schema';
import DropdownStatusSearch from '@settings/_lib/components/dropdown-status-search/dropdown-status-search';
import {useJobTemplateItem} from '@settings/_lib/components/job-templates/hooks/use-job-template-item';
import TopSearchPrimaryInput from '@/core/ui/components/jb-top-shared-bar/top-search-primary-input';

const JobTemplatesHeader = ({
	revalidateApiKey
}: {
	revalidateApiKey: string;
}): React.ReactNode => {
	const t = useTranslations('job_templates');
	const {onClickAddButton} = useJobTemplateItem();

	return (
		<>
			<Flex
				gap={{base: 'md', sm: 'none'}}
				align={{sm: 'center'}}
				direction={{base: 'column', sm: 'row'}}
				justify="space-between"
			>
				<Title order={3}>{t('title')}</Title>
				<Flex direction={{base: 'column', md: 'row'}} gap="sm">
					<DropdownStatusSearch revalidateApiKey={revalidateApiKey} />
					<JbButton
						schema={getAddNewJobTemplateButtonSchema({t})}
						onClick={onClickAddButton}
					/>
				</Flex>
			</Flex>
			<TopSearchPrimaryInput />
		</>
	);
};

export default JobTemplatesHeader;
