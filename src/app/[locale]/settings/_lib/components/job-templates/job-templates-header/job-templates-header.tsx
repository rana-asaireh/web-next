'use client';

import {Flex, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {getAddNewJobTemplateButtonSchema} from '@settings/_lib/utils/job-templates-schema';
import DropdownStatusSearch from '@settings/_lib/components/dropdown-status-search/dropdown-status-search';
import {useJobTemplateItem} from '@settings/_lib/components/job-templates/hooks/use-job-template-item';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';
import {KbButton} from '@bloovo/web-core/ui';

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
					<KbProtectedButton
						requiredPermissions={[
							USER_PERMISSIONS.VIEW_JOB_TEMPLATES,
							USER_PERMISSIONS.ADD_JOB_TEMPLATES
						]}
						allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
					>
						<KbButton
							schema={getAddNewJobTemplateButtonSchema({t})}
							onClick={onClickAddButton}
						/>
					</KbProtectedButton>
				</Flex>
			</Flex>
			<KbTopSearchPrimaryInput />
		</>
	);
};

export default JobTemplatesHeader;
