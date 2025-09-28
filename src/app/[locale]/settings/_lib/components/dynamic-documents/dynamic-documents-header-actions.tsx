import {useTranslations} from 'next-intl';
import DropdownStatusSearch from '@settings/_lib/components/dropdown-status-search/dropdown-status-search';
import {DYNAMIC_DOCUMENTS_API} from '@settings/_lib/constants/api';
import {KbButton} from '@bloovo/web-core/ui';
import {getDynamicDocumentStatusSearchSchema} from '@settings/_lib/utils/dynamic-documents';
import {IconCirclePlusFilled} from '@tabler/icons-react';
import React from 'react';

export const DynamicDocumentsHeaderActions: React.FC = () => {
	const t = useTranslations('dynamic_document');
	const statusOptionsFilterSchema = getDynamicDocumentStatusSearchSchema({t});

	return (
		<>
			<DropdownStatusSearch
				revalidateApiKey={DYNAMIC_DOCUMENTS_API.DYNAMIC_DOCUMENTS_LIST}
				name="status"
				defaultSelectedValue="all"
				options={statusOptionsFilterSchema}
			/>
			<KbButton
				schema={{
					label: t('create_new'),
					leftSection: (
						<IconCirclePlusFilled size={16} stroke={1.5} />
					),
					size: 'lg'
				}}
			/>
		</>
	);
};
