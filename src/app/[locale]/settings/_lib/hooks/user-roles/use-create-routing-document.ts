import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IDynamicDocumentForm,
	IVariablesItem
} from '@settings/_lib/models/dynamic-documents-interface';
import {ROUTING_DOCS_API} from '@settings/_lib/constants/api';
import {IRoutingDocItem} from '@settings/_lib/models/routing-docs.interface';
import {
	kbFetch,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {OFFER_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {Errors} from '@bloovo/web-core/models';
import {useState} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {IRoutingDocumentFormReturn} from '@settings/_lib/models/routing-document.interface';
import {useDisclosure} from '@mantine/hooks';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

export const UseCreateRoutingDocument = ({
	id
}: {
	id?: string;
}): IRoutingDocumentFormReturn => {
	const isUpdateMode = !!id;
	const [isSubmitLoading, setSubmitIsLoading] = useState(false);
	const router = useRouter();
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	if (!params.get('status')) params.append('status', 'active');
	const queryString = params.toString();

	const t = useTranslations('offer_letter.routing_docs');
	const [
		isPreviewModalContentOpened,
		{open: openPreviewModalContent, close: closePreviewModalContent}
	] = useDisclosure(false);
	const {data: variables} = useKbFetch<string[]>({
		url: ROUTING_DOCS_API.ROUTING_DOCS_VARIABLES
	});
	const {data: offerLetterVariables} = useKbFetch<IVariablesItem[]>({
		url: ROUTING_DOCS_API.ROUTING_DOCS_OFFER_LETTER_VARIABLES
	});
	const {data: selectedDoc} = useKbFetch<IRoutingDocItem>({
		url: ROUTING_DOCS_API.ROUTING_DOCS_GET_BY_ID({id}),
		swrOptions: {
			revalidateOnMount: isUpdateMode
		}
	});

	function routingDocumentActions({id}: {id?: string}) {
		return {
			create: async ({
				name,
				content
			}: {
				name: string;
				content: string;
			}) => {
				await kbFetch(ROUTING_DOCS_API.ROUTING_DOCS_CREATE, {
					method: 'POST',
					payload: {name, content}
				});
			},
			update: async ({
				name,
				content
			}: {
				name: string;
				content: string;
			}) => {
				await kbFetch(ROUTING_DOCS_API.ROUTING_DOCS_UPDATE({id}), {
					method: 'PUT',
					payload: {name, content}
				});
			}
		};
	}

	async function onSubmit(values: IDynamicDocumentForm) {
		setSubmitIsLoading(true);
		try {
			const {name, content} = values;
			const actions = routingDocumentActions({id});
			const actionType = isUpdateMode ? 'update' : 'create';
			await actions[actionType]({name, content});

			showSuccessToast({
				message: t(
					isUpdateMode
						? 'dynamic_document_updated_successfully'
						: 'dynamic_document_created_successfully'
				)
			});
			router.push(
				getRouteWithLocale({
					route: OFFER_SETTINGS_ROUTES.ROUTING_DOCS_LIST
				})
			);
			await revalidateByBaseApiKeys({
				keysToRevalidate: [`${ROUTING_DOCS_API.LIST}${queryString}`],
				revalidate: true
			});
		} catch (error) {
			showDangerToast({
				title: (error as Errors)?.message,
				message: ''
			});
		} finally {
			setSubmitIsLoading(false);
		}
	}
	const submitLabel = isUpdateMode ? t('update') : t('save');
	const goBack = () =>
		router.push(
			getRouteWithLocale({
				route: OFFER_SETTINGS_ROUTES.ROUTING_DOCS_LIST
			})
		);

	return {
		variables: [
			...(offerLetterVariables?.map(({name}: {name: string}) => name) ||
				[]),
			...(variables || [])
		],
		isUpdateMode,
		selectedDoc,
		onSubmit,
		isSubmitLoading,
		submitLabel,
		goBack,
		isPreviewModalContentOpened,
		closePreviewModalContent,
		openPreviewModalContent
	};
};
