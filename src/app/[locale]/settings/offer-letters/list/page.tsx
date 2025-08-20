'use client';

import {ReactNode, use} from 'react';
import {IconFile} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {OFFERS_SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {useOfferLetters} from '@settings/_lib/components/offer-letters/hooks/use-offer-letters';
import DefaultSettingsListWrapper from '@settings/_lib/components/default-settings-list-wrappper/default-settings-list-wrapper';
import useOfferLetter from '@settings/_lib/components/offer-letters/hooks/use-offer-letter';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {KbListSecondaryCard} from '@bloovo/web-core/ui';

const OfferLettersList = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): ReactNode => {
	const searchParams = use(props.searchParams);
	const t = useTranslations('offer_letters');
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {deleteRestoreOfferLetter} = useOfferLetter({t});
	const {handleAdd, handleEdit, handleDelete} = useOfferLetters({
		queryString,
		deleteRestoreOfferLetter
	});

	return (
		<DefaultSettingsListWrapper
			apiLink={OFFERS_SETTINGS_API_LINKS.GET_OFFER_LETTERS}
			searchParams={searchParams}
			icon={<IconFile />}
			t={t}
			requiredPermissions={{
				add: [
					USER_PERMISSIONS.VIEW_OFFER_LETTERS,
					USER_PERMISSIONS.ADD_OFFER_LETTERS
				],
				edit: [
					USER_PERMISSIONS.VIEW_OFFER_LETTERS,
					USER_PERMISSIONS.EDIT_OFFER_LETTERS
				],
				deleteRestore: [
					USER_PERMISSIONS.VIEW_OFFER_LETTERS,
					USER_PERMISSIONS.DELETE_RESTORE_OFFER_LETTERS
				]
			}}
			onClickAddButton={handleAdd}
			onClickEditButton={({item}) =>
				handleEdit({offerLetterId: item?._id})
			}
			onClickDeleteButton={({actionType, item}) =>
				handleDelete({actionType, item})
			}
			ListComponent={KbListSecondaryCard}
		/>
	);
};

export default OfferLettersList;
