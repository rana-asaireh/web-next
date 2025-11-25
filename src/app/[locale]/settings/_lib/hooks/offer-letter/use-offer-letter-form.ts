import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IVariablesItem} from '@settings/_lib/models/dynamic-documents-interface';
import {OFFER_SETTINGS_API} from '@settings/_lib/constants/api';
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
import {useDisclosure} from '@mantine/hooks';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {
	IOfferLetterFormValues,
	IOffersLetterFormReturn,
	IOffersLetterItem,
	ISalaryScaleItem
} from '@settings/_lib/models/offer-letter.interface';

export const UseOfferLetterForm = ({
	id
}: {
	id?: string;
}): IOffersLetterFormReturn => {
	const isUpdateMode = !!id;
	const [isSubmitLoading, setSubmitIsLoading] = useState(false);
	const router = useRouter();
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	if (!params.get('status')) params.append('status', 'active');
	const queryString = params.toString();

	const t = useTranslations('offer_letter');
	const [
		isPreviewModalContentOpened,
		{open: openPreviewModalContent, close: closePreviewModalContent}
	] = useDisclosure(false);
	const {data: variables} = useKbFetch<string[]>({
		url: OFFER_SETTINGS_API.OFFER_LETTERS_VARIABLES
	});
	const {data: offerLetterVariables} = useKbFetch<IVariablesItem[]>({
		url: OFFER_SETTINGS_API.OFFER_LETTER_VARIABLES_TYPE
	});
	const {data: selectedDoc} = useKbFetch<IOffersLetterItem>({
		url: OFFER_SETTINGS_API.OFFER_LETTER_GET_BY_ID({id}),
		swrOptions: {
			revalidateOnMount: isUpdateMode
		}
	});
	const {data: salaryScaleData} = useKbFetch<ISalaryScaleItem[]>({
		url: OFFER_SETTINGS_API.OFFER_LETTERS_SALARY_SCALE_LEVELS
	});

	function transformOfferItemData(source: IOffersLetterItem) {
		const result = {
			name: source.name,
			content: source.content
		} as IOfferLetterFormValues;

		const units = source.salary_scale_units || [];

		units.forEach((item) => {
			// pick a stable key for the level (use level.name if available)
			const level = item?.level || {};
			const key = level?.name || level?._id || item?.name || item?._id;
			// choose value:
			// 1) prefer the salary_scale_unit._id if it is included in level.units
			// 2) otherwise prefer the first id in level.units
			// 3) otherwise fallback to the salary_scale_unit._id
			let value = null;
			if (Array.isArray(level.units) && level.units.length > 0) {
				if (item._id && level.units.includes(item._id)) {
					value = item._id;
				} else {
					value = level.units[0];
				}
			} else {
				value = item._id;
			}

			// assign to result using the level name as key (safe for duplicates — last wins)
			result[key] = value;
		});
		Object.keys(result).forEach((k) => {
			if (result[k] === null) delete result[k];
		});

		return result;
	}

	function routingDocumentActions({id}: {id?: string}) {
		return {
			create: async ({
				name,
				content,
				salary_scale_units
			}: {
				name: string;
				content: string;
				salary_scale_units: string[];
			}) => {
				await kbFetch(OFFER_SETTINGS_API.OFFER_LETTERS_CREATE, {
					method: 'POST',
					payload: {name, content, salary_scale_units}
				});
			},
			update: async ({
				name,
				content,
				salary_scale_units
			}: {
				name: string;
				content: string;
				salary_scale_units: string[];
			}) => {
				await kbFetch(OFFER_SETTINGS_API.OFFER_LETTERS_UPDATE({id}), {
					method: 'PUT',
					payload: {name, content, salary_scale_units}
				});
			}
		};
	}

	async function onSubmit(values: IOfferLetterFormValues) {
		setSubmitIsLoading(true);
		try {
			const {name, content} = values;

			const salaryScaleUnits =
				salaryScaleData
					?.map((item) => values?.[item.name])
					.filter(Boolean) || [];
			const actions = routingDocumentActions({id});
			const actionType = isUpdateMode ? 'update' : 'create';
			await actions[actionType]({
				name,
				content,
				salary_scale_units: salaryScaleUnits
			});

			showSuccessToast({
				message: t(
					isUpdateMode
						? 'doc_updated_successfully'
						: 'doc_created_successfully'
				)
			});
			router.push(
				getRouteWithLocale({
					route: OFFER_SETTINGS_ROUTES.OFFER_LETTERS_LIST
				})
			);
			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					`${OFFER_SETTINGS_API.OFFER_LETTERS_LIST}${queryString}`
				],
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
				route: OFFER_SETTINGS_ROUTES.OFFER_LETTERS_LIST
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
		openPreviewModalContent,
		salaryScaleData,
		transformOfferItemData
	};
};
