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
import {useSearchParams} from 'next/navigation';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {ADMIN_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useState} from 'react';
import {Errors} from '@bloovo/web-core/models';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useRouteHistory} from '@core-adapter/_lib/hooks/use-route-history';

export const useDynamicDocumentForm = ({
	id
}: ICreateDynamicDocumentProps): IDynamicDocumentFormReturn => {
	const t = useTranslations('dynamic_document');
	const {redirectToPreviousRoute} = useRouteHistory();
	const isUpdateMode = !!id;
	const inputSchema = getDynamicDocumentsSchema({t});
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	const queryString = params.toString();
	const revalidateDynamicList = `${DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_LIST}${queryString}`;

	const [isSubmitLoading, setSubmitIsLoading] = useState(false);
	const {data: selectedDoc} = useKbFetch<IDocument>({
		url: DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_GET_BY_ID({id}),
		swrOptions: {
			revalidateOnMount: isUpdateMode
		}
	});
	const {data: variables} = useKbFetch<IVariablesItem[]>({
		url: DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_VARIABLES
	});
	const {data: applicationStagesVariables} = useKbFetch<string[]>({
		url: DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_APPLICATION_STAGES_VARIABLES
	});

	const revalidateDynamicDocumentRequestsData = async () => {
		await revalidateByBaseApiKeys({
			keysToRevalidate: [revalidateDynamicList],
			revalidate: true
		});
	};

	function dynamicDocumentActions({id}: {id?: string}) {
		return {
			create: async ({
				name,
				content
			}: {
				name: string;
				content: string;
			}) => {
				await kbFetch(
					DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_CREATE,
					{
						method: 'POST',
						payload: {name, content}
					}
				);
			},
			update: async ({
				name,
				content
			}: {
				name: string;
				content: string;
			}) => {
				await kbFetch(
					DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_UPDATE({id}),
					{
						method: 'PUT',
						payload: {name, content}
					}
				);
			}
		};
	}

	async function onSubmit(values: IDynamicDocumentForm) {
		setSubmitIsLoading(true);
		try {
			const {name, content} = values;
			const actions = dynamicDocumentActions({id});
			const actionType = isUpdateMode ? 'update' : 'create';
			await actions[actionType]({name, content});

			showSuccessToast({
				message: t(
					isUpdateMode
						? 'dynamic_document_updated_successfully'
						: 'dynamic_document_created_successfully'
				)
			});
			redirectToPreviousRoute({
				defaultRoute: getRouteWithLocale({
					route: ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_LIST
				})
			});
			await revalidateDynamicDocumentRequestsData();
		} catch (error) {
			showDangerToast({
				title: (error as Errors)?.message,
				message: ''
			});
		} finally {
			setSubmitIsLoading(false);
		}
	}
	const title = id
		? t('dynamic_document_title_update')
		: t('dynamic_document_title_create');
	const submitLabel = isUpdateMode ? t('update') : t('save');

	return {
		variables: [
			...(variables?.map(({name}: {name: string}) => name) || []),
			...(applicationStagesVariables || [])
		],
		isUpdateMode,
		onSubmit,
		inputSchema,
		isSubmitLoading,
		selectedDoc,
		title,
		submitLabel
	};
};
