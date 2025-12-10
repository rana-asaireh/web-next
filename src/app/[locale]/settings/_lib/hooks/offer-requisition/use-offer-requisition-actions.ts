import {useState} from 'react';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {OFFERS_SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {OFFER_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useError} from '@bloovo/web-core/hooks';
import {useTranslations} from 'next-intl';
import {useRouter} from 'next/navigation';
import {OfferRequisitionActions} from '@settings/_lib/models/offer-requisition.type';
import {
	IOfferRequisition,
	IUseOfferRequisitionApproversActionsReturn
} from '@settings/_lib/models/offer-requisition.interface';

export const useOfferRequisitionActions = ({
	closeModal
}: {
	closeModal?: () => void;
}): IUseOfferRequisitionApproversActionsReturn => {
	const t = useTranslations('offer_requisition');
	const router = useRouter();
	const {setErrors} = useError();
	const [isSubmitting, setIsSubmitting] = useState(false);

	/**
	 * All API actions grouped in one object.
	 * Payloads MUST be pre-built before calling onSubmit.
	 */
	const actions = {
		update_approvers: async (payload: IOfferRequisition | undefined) => {
			return kbFetch(OFFERS_SETTINGS_API_LINKS.UPDATE_OFFER_REQUISITION, {
				method: 'PUT',
				payload
			});
		},

		update_auto_approval: async (payload: IOfferRequisition | undefined) => {
			return kbFetch(OFFERS_SETTINGS_API_LINKS.UPDATE_OFFER_REQUISITION, {
				method: 'PUT',
				payload
			});
		},

		update_structure: async (payload: IOfferRequisition | undefined) => {
			return kbFetch(OFFERS_SETTINGS_API_LINKS.UPDATE_OFFER_REQUISITION, {
				method: 'PUT',
				payload
			});
		},

		update_priority: async (payload: IOfferRequisition | undefined) => {
			return kbFetch(OFFERS_SETTINGS_API_LINKS.UPDATE_OFFER_REQUISITION, {
				method: 'PUT',
				payload
			});
		}
	};

	/**
	 * Generic success messages for each action.
	 * You can customize keys as needed.
	 */
	const successMessage = ({actionType}: {actionType: OfferRequisitionActions}): string => {
		switch (actionType) {
			case 'update_approvers':
				return t('offer_requisition_success');
			case 'update_structure':
				return t('offer_requisition_approvers_update_message');
			default:
				return t('updated_successfully');
		}
	};

	/**
	 * Main handler identical pattern to useUserGroupActions
	 */
	const onSubmit = async ({
		actionType,
		formValue,
		shouldRedirect = false,
		withSuccessToast = true
	}: {
		actionType: OfferRequisitionActions;
		formValue: IOfferRequisition | undefined;
		shouldRedirect?: boolean;
		withSuccessToast?: boolean;
	}) => {
		setIsSubmitting(true);

		try {
			await actions[actionType](formValue);

			if (withSuccessToast) {
				showSuccessToast({
					message: successMessage({actionType})
				});
			}
			await revalidateByBaseApiKeys({
				keysToRevalidate: [OFFERS_SETTINGS_API_LINKS.GET_OFFER_REQUISITION]
			});

			// optional redirect (used for ApproversSubmission)
			if (shouldRedirect) {
				router.push(
					getRouteWithLocale({
						route: OFFER_SETTINGS_ROUTES.OFFER_REQUISITION
					})
				);
			}

			// optional close modal
			closeModal?.();
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsSubmitting(false);
		}
	};

	return {
		onSubmit,
		isSubmitting
	};
};

export default useOfferRequisitionActions;
