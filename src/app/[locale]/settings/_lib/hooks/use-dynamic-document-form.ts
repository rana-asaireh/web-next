import {useTranslations} from 'next-intl';
import {
	kbFetch,
	showSuccessToast,
	showDangerToast
} from '@bloovo/web-core/utils';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {getDynamicDocumentsSchema} from '@settings/_lib/utils/dynamic-document-form-schema';
import {
	ICreateDynamicDocumentProps,
	IDocument,
	IDynamicDocumentForm,
	IDynamicDocumentFormReturn,
	IVariablesItem
} from '@settings/_lib/models/dynamic-documents-interface';
import {DYNAMIC_DOCUMENTS_API_LINKS} from '@settings/_lib/constants/api';
import {useSWRConfig} from 'swr';
import {useRouter} from 'next/navigation';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {ADMIN_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useState} from 'react';
import {Errors} from '@bloovo/web-core/models';

export const useDynamicDocumentForm = ({
	id
}: ICreateDynamicDocumentProps): IDynamicDocumentFormReturn => {
	const t = useTranslations('dynamic_document');
	const {mutate} = useSWRConfig();
	const router = useRouter();
	const isUpdateMode = !!id;
	const inputSchema = getDynamicDocumentsSchema({t});
	const [createUpdateIsLoading, setCreateUpdateIsLoading] = useState(false);
	const {data: selectedDoc} = useKbFetch<IDocument>({
		url: DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_GET_BY_ID({id}),
		swrOptions: {
			revalidateOnMount: isUpdateMode
		}
	});
	const {data: variables} = useKbFetch<IVariablesItem[]>({
		url: DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_VARIABLES
	});

	const revalidateAdminAccessRequestsData = async () => {
		await mutate(DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_LIST);
	};
	const onSubmit = async (values: IDynamicDocumentForm) => {
		setCreateUpdateIsLoading(true);
		try {
			if (isUpdateMode) {
				const {name, content} = values;
				await kbFetch(
					`${DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_UPDATE({id})}`,
					{
						method: 'PUT',
						payload: {content, name}
					}
				);
				showSuccessToast({
					message: t('dynamic_document_updated_successfully')
				});
			} else {
				const {name, content} = values;
				await kbFetch(
					`${DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_CREATE}`,
					{
						method: 'POST',
						payload: {content, name}
					}
				);
				showSuccessToast({
					message: t('dynamic_document_created_successfully')
				});
			}
		} catch (error) {
			showDangerToast({
				title: (error as Errors)?.message,
				message: ''
			});
		} finally {
			await revalidateAdminAccessRequestsData();
			setCreateUpdateIsLoading(false);
			router.push(
				getRouteWithLocale({
					route: ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_LIST
				})
			);
		}
	};

	const title = id
		? t('dynamic_document_title_update')
		: t('dynamic_document_title_create');
	const submitLabel = isUpdateMode ? t('update') : t('save');

	return {
		variables,
		isUpdateMode,
		onSubmit,
		inputSchema,
		createUpdateIsLoading,
		selectedDoc,
		title,
		submitLabel
	};
};
