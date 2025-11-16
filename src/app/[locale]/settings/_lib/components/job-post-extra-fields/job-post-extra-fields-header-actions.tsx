import React from 'react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {JOB_POST_EXTRA_FIELDS_PERMISSIONS} from '@settings/_lib/permissions/settings.job-post-extra-fields.permissions';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@/app/[locale]/(theme)/_lib/components/dropdown-status-search/dropdown-status-search';
import {JOB_POST_EXTRA_FIELDS_API_LINKS} from '../../constants/api';
import {IconPlus} from '@tabler/icons-react';

interface JobPostExtraFieldsHeaderActionsProps {
	handleCreate: () => void;
}

export const JobPostExtraFieldsHeaderActions = ({
	handleCreate
}: JobPostExtraFieldsHeaderActionsProps): React.ReactElement => {
	const t = useTranslations('job_post_extra_fields');

	// return (
	// <KbProtected
	// 	{...JOB_POST_EXTRA_FIELDS_PERMISSIONS.canViewJobPostExtraFieldsCreate()}
	// >
	// 	<KbButton
	// 		schema={{
	// 			label: t('add_new_field'),
	// 			onClick: handleCreate
	// 		}}
	// 	/>
	// </KbProtected>
	// );

	return (
		<Flex
			gap="sm"
			align="flex-start"
			justify={{base: 'flex-start', lg: 'flex-end'}}
			wrap={{base: 'wrap', md: 'nowrap'}}
			mb="sm"
			w="100%"
		>
			<Box flex={1} w={{base: '100%', lg: 'auto'}} miw="100">
				<DropdownStatusSearch
					revalidateApiKey={JOB_POST_EXTRA_FIELDS_API_LINKS.GET_ALL}
					name="status"
				/>
			</Box>
			<Box flex={1} w={{base: '100%', lg: 'auto'}}>
				<KbProtected
					{...JOB_POST_EXTRA_FIELDS_PERMISSIONS.canViewJobPostExtraFieldsCreate()}
				>
					<KbButton
						schema={{
							label: t('add_new_button'),
							fullWidth: true,
							leftSection: <IconPlus size={20} stroke={2} />,
							size: 'lg'
						}}
						onClick={handleCreate}
					/>
				</KbProtected>
			</Box>
		</Flex>
	);
};
