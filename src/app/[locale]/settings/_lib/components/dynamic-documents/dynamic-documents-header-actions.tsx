import {useTranslations} from 'next-intl';
import DropdownStatusSearch from '@settings/_lib/components/dropdown-status-search/dropdown-status-search';
import {DYNAMIC_DOCUMENTS_API} from '@settings/_lib/constants/api';
import {KbButton} from '@bloovo/web-core/ui';
import {getDynamicDocumentStatusSearchSchema} from '@settings/_lib/utils/dynamic-documents';
import {IconCirclePlusFilled} from '@tabler/icons-react';
import React from 'react';
import {useScreen} from '@bloovo/web-core/hooks';
import {Box} from '@mantine/core';

export const DynamicDocumentsHeaderActions: React.FC = () => {
	const t = useTranslations('dynamic_document');
	const statusOptionsFilterSchema = getDynamicDocumentStatusSearchSchema({t});
	const {isMediumScreen} = useScreen();

	return (
		<>
			<Box w={'100%'}>
				<DropdownStatusSearch
					revalidateApiKey={
						DYNAMIC_DOCUMENTS_API.DYNAMIC_DOCUMENTS_LIST
					}
					name="status"
					defaultSelectedValue="active"
					options={statusOptionsFilterSchema}
				/>
			</Box>
			<Box w={{base: '100%', md: 'auto'}}>
				<KbButton
					schema={{
						label: t('create_new'),
						leftSection: (
							<IconCirclePlusFilled size={16} stroke={1.5} />
						),
						size: 'lg',
						fullWidth: !!isMediumScreen
					}}
				/>
			</Box>
		</>
	);
};
