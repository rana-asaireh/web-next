'use client';

import {ReactNode, use} from 'react';
import {IconFile} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {OFFERS_SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {useOfferLetters} from '@settings/_lib/components/offer-letters/hooks/use-offer-letters';
import DefaultSettingsListWrapper from '@settings/_lib/components/default-settings-list-wrappper/default-settings-list-wrapper';
import useOfferLetter from '@settings/_lib/components/offer-letters/hooks/use-offer-letter';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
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
					USER_PERMISSIONS.OFFER_LETTER_LIST,
					USER_PERMISSIONS.OFFER_LETTER_CREATE
				],
				edit: [
					USER_PERMISSIONS.OFFER_LETTER_LIST,
					USER_PERMISSIONS.OFFER_LETTER_UPDATE
				],
				deleteRestore: [
					USER_PERMISSIONS.OFFER_LETTER_LIST,
					USER_PERMISSIONS.OFFER_LETTER_DELETE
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
