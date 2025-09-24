import {useRouter} from 'next/navigation';
import {OFFER_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {IKbListCardItem} from '@bloovo/web-core/ui';

export const useOfferLetters = ({
	queryString,
	deleteRestoreOfferLetter
}: {
	queryString?: string;
	deleteRestoreOfferLetter: ({
		offerLetterId,
		restore,
		queryString
	}: {
		offerLetterId: string;
		restore?: boolean;
		queryString?: string;
	}) => Promise<void>;
}): {
	handleAdd: () => void;
	handleEdit: ({offerLetterId}: {offerLetterId: string}) => void;
	handleDelete: ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}) => Promise<void>;
} => {
	const router = useRouter();

	const handleAdd = () => {
		router.push(OFFER_SETTINGS_ROUTES.ADD_OFFER_LETTER);
	};

	const handleEdit = ({offerLetterId}: {offerLetterId: string}) => {
		router.push(
			OFFER_SETTINGS_ROUTES.EDIT_OFFER_LETTER.replace(
				'[offerLetterId]',
				offerLetterId
			)
		);
	};

	const handleDelete = async ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}): Promise<void> => {
		await deleteRestoreOfferLetter({
			offerLetterId: item?._id,
			restore: actionType == 'restore',
			queryString
		});
	};

	return {
		handleAdd,
		handleEdit,
		handleDelete
	};
};
