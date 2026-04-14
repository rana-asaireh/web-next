import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IDynamicDocumentForm, IVariablesItem} from '@settings/_lib/models/dynamic-documents-interface';
import {OFFER_API_LINKS} from '@settings/_lib/constants/api';
import {IRoutingDocItem, IRoutingDocumentFormReturn} from '@settings/_lib/models/routing-docs.interface';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {OFFER_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useState} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useError} from '@bloovo/web-core/hooks';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';

export const useRoutingDocumentForm = ({id}: {id?: string}): IRoutingDocumentFormReturn => {
	const isUpdateMode = !!id;
	const [isSubmitLoading, setSubmitIsLoading] = useState(false);
	const router = useRouter();
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	if (!params.get('status')) params.append('status', 'active');
	const {setErrors, error, resetErrors} = useError();
	const queryString = params.toString();

	const t = useTranslations('routing_docs');
	const {data: variables} = useKbFetch<string[]>({
		url: OFFER_API_LINKS.ROUTING_DOCS_VARIABLES
	});
	const {data: offerLetterVariables} = useKbFetch<IVariablesItem[]>({
		url: OFFER_API_LINKS.ROUTING_DOCS_OFFER_LETTER_VARIABLES({type: '2'})
	});
	const {data: selectedDoc} = useKbFetch<IRoutingDocItem>({
		url: OFFER_API_LINKS.ROUTING_DOCS_GET_BY_ID({id}),
		shouldHitApi: isUpdateMode
	});

	const routingDocumentActions = ({id}: {id?: string}) => {
		return {
			create: async ({name, content}: {name: string; content: string}) => {
				await kbFetch(OFFER_API_LINKS.ROUTING_DOCS_CREATE, {
					method: 'POST',
					payload: {name, content}
				});
			},
			update: async ({name, content}: {name: string; content: string}) => {
				await kbFetch(OFFER_API_LINKS.ROUTING_DOCS_UPDATE({id}), {
					method: 'PUT',
					payload: {name, content}
				});
				await revalidateByBaseApiKeys({
					keysToRevalidate: [OFFER_API_LINKS.ROUTING_DOCS_UPDATE({id})],
					revalidate: true
				});
			}
		};
	};

	const onSubmit = async (values: IDynamicDocumentForm) => {
		setSubmitIsLoading(true);
		resetErrors();
		try {
			const {name, content} = values;
			const actions = routingDocumentActions({id});
			const actionType = isUpdateMode ? 'update' : 'create';
			await actions[actionType]({name, content});
			showSuccessToast({
				message: t(isUpdateMode ? 'doc_updated_successfully' : 'doc_created_successfully')
			});
			router.push(
				getRouteWithLocale({
					route: OFFER_SETTINGS_ROUTES.ROUTING_DOCS_LIST
				})
			);
			await revalidateByBaseApiKeys({
				keysToRevalidate: [`${OFFER_API_LINKS.ROUTING_DOCS_LIST}${queryString}`],
				revalidate: true
			});
		} catch (error) {
			setErrors(error as Error);
		} finally {
			setSubmitIsLoading(false);
		}
	};
	const submitLabel = isUpdateMode ? t('update') : t('save');
	const goBack = () =>
		router.push(
			getRouteWithLocale({
				route: OFFER_SETTINGS_ROUTES.ROUTING_DOCS_LIST
			})
		);
	const title = isUpdateMode ? t('routing_docs_title_update') : t('routing_docs_title_create');
	const createUpdatePermissions = isUpdateMode
		? SETTINGS_OFFERS_PERMISSIONS.canUpdateRoutingDocsSettings()
		: SETTINGS_OFFERS_PERMISSIONS.canCreateRoutingDocsSettings();

	return {
		variables: [...(offerLetterVariables?.map(({name}: {name: string}) => name) || []), ...(variables || [])],
		selectedDoc,
		onSubmit,
		isSubmitLoading,
		submitLabel,
		goBack,
		error,
		title,
		createUpdatePermissions
	};
};
