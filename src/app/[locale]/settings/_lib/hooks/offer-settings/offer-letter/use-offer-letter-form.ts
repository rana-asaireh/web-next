import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IVariablesItem} from '@settings/_lib/models/dynamic-documents-interface';
import {OFFER_API_LINKS} from '@settings/_lib/constants/api';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {OFFER_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useState} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {
	IOfferLetterFormValues,
	IOfferLetterPayload,
	IOffersLetterFormReturn,
	IOffersLetterItem,
	ISalaryScaleItem
} from '@settings/_lib/models/offer-letter.interface';
import {useError} from '@bloovo/web-core/hooks';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';

export const useOfferLetterForm = ({id}: {id?: string}): IOffersLetterFormReturn => {
	const isUpdateMode = !!id;
	const [isSubmitLoading, setSubmitIsLoading] = useState(false);
	const {setErrors, error, resetErrors} = useError();
	const router = useRouter();
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	if (!params.get('status')) params.append('status', 'active');
	const queryString = params.toString();
	const t = useTranslations('offer_letter');

	const {data: variables} = useKbFetch<string[]>({
		url: OFFER_API_LINKS.OFFER_LETTERS_VARIABLES
	});

	const {data: offerLetterVariables} = useKbFetch<IVariablesItem[]>({
		url: OFFER_API_LINKS.OFFER_LETTER_VARIABLES_TYPE
	});

	const {data: selectedDoc} = useKbFetch<IOffersLetterItem>({
		url: OFFER_API_LINKS.OFFER_LETTER_GET_BY_ID({id}),
		shouldHitApi: isUpdateMode
	});

	const {data: salaryScaleData} = useKbFetch<ISalaryScaleItem[]>({
		url: OFFER_API_LINKS.OFFER_LETTERS_SALARY_SCALE_LEVELS
	});

	const routingDocumentActions = ({id}: {id?: string}) => {
		return {
			create: async ({name, content, salary_scale_units}: IOfferLetterPayload) => {
				await kbFetch(OFFER_API_LINKS.OFFER_LETTERS_CREATE, {
					method: 'POST',
					payload: {name, content, salary_scale_units}
				});
			},
			update: async ({name, content, salary_scale_units}: IOfferLetterPayload) => {
				await kbFetch(OFFER_API_LINKS.OFFER_LETTERS_UPDATE({id}), {
					method: 'PUT',
					payload: {name, content, salary_scale_units}
				});
				await revalidateByBaseApiKeys({
					keysToRevalidate: [OFFER_API_LINKS.OFFER_LETTER_GET_BY_ID({id})],
					revalidate: true
				});
			}
		};
	};

	const onSubmit = async (values: IOfferLetterFormValues) => {
		resetErrors();
		setSubmitIsLoading(true);

		try {
			const {name, content, salary_scale_units} = values;

			// salary_scale_units is {L1: "id1", L2: "id2", L3: "id3"}
			// Transform to ["id1", "id2", "id3"] using salaryScaleData order
			const unitsArray = Object.values(salary_scale_units || {}).filter(Boolean) as string[];

			const payload: IOfferLetterPayload = {
				name,
				content,
				salary_scale_units: unitsArray
			};

			const actions = routingDocumentActions({id});
			await actions[isUpdateMode ? 'update' : 'create'](payload);

			showSuccessToast({
				message: t(isUpdateMode ? 'doc_updated_successfully' : 'doc_created_successfully')
			});

			router.push(getRouteWithLocale({route: OFFER_SETTINGS_ROUTES.OFFER_LETTERS_LIST}));

			await revalidateByBaseApiKeys({
				keysToRevalidate: [`${OFFER_API_LINKS.OFFER_LETTERS_LIST}${queryString}`],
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
				route: OFFER_SETTINGS_ROUTES.OFFER_LETTERS_LIST
			})
		);
	const title = isUpdateMode ? t('edit_offer_letter_title') : t('create_offer_letter_title');
	const createUpdatePermissions = isUpdateMode
		? SETTINGS_OFFERS_PERMISSIONS.canUpdateOffersLetterSettings()
		: SETTINGS_OFFERS_PERMISSIONS.canCreateOffersLetterSettings();

	return {
		variables: [...(offerLetterVariables?.map(({name}: {name: string}) => name) || []), ...(variables || [])],
		isUpdateMode,
		selectedDoc,
		onSubmit,
		isSubmitLoading,
		submitLabel,
		goBack,
		salaryScaleData,
		error,
		title,
		createUpdatePermissions
	};
};
