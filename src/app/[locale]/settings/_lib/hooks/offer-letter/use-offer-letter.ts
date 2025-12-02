import {useRouter, useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';

import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {OFFER_API_LINKS} from '@settings/_lib/constants/api';

import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {IOffersLetterDoc, IOffersLetterDocs} from '@settings/_lib/models/offer-letter.interface';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {OFFER_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';

export const useOfferLetter = (): IOffersLetterDocs => {
	const router = useRouter();
	const t = useTranslations('offer_letter');
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	if (!params.get('status')) params.append('status', 'active');

	const queryString = params.toString();
	const {
		data: offersData,
		isLoading,
		error: offerDataError
	} = useKbFetch<IOffersLetterDoc>({
		url: `${OFFER_API_LINKS.OFFER_LETTERS_LIST}${queryString}`
	});

	const onClickEditButton = ({docId}: {docId: string}) => {
		router.push(
			getRouteWithLocale({
				route: OFFER_SETTINGS_ROUTES.OFFER_LETTERS_UPDATE.replace('[offerDocId]', docId)
			})
		);
	};

	const onClickCreateButton = () => {
		router.push(
			getRouteWithLocale({
				route: OFFER_SETTINGS_ROUTES.OFFER_LETTERS_CREATE
			})
		);
	};

	const offerLetterRequiredPermissions = {
		add: SETTINGS_OFFERS_PERMISSIONS.canCreateOffersLetterSettings().requiredPermissions || [],
		edit: SETTINGS_OFFERS_PERMISSIONS.canUpdateOffersLetterSettings().requiredPermissions || [],
		deleteRestore: SETTINGS_OFFERS_PERMISSIONS.canDeleteOffersLetterSettings().requiredPermissions || []
	};

	const onClickDeleteButton = async ({
		docId,
		docName,
		deleted
	}: {
		docId: string;
		docName: string;
		deleted: boolean;
	}) => {
		if (!docId) return;

		await kbFetch(`${OFFER_API_LINKS.OFFER_LETTERS_DELETE({docId, deleted})}`, {
			method: 'DELETE'
		});
		await revalidateByBaseApiKeys({
			keysToRevalidate: [`${OFFER_API_LINKS.OFFER_LETTERS_LIST}`]
		});
		showSuccessToast({
			message: t(deleted ? 'restored_doc_success_body' : 'deleted_doc_success_body', {docName})
		});
	};

	return {
		isLoading,
		offersData,
		onClickDeleteButton,
		onClickEditButton,
		onClickCreateButton,
		offerLetterRequiredPermissions,
		offerDataError
	};
};
