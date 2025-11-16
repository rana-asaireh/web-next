import {ReactNode} from 'react';
import {IInviewsTargetProfile} from '@settings/_lib/models/inviews.interface';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {useLocale, useTranslations} from 'next-intl';
import {formatDate} from '@bloovo/web-core/utils';
import {SETTINGS_INVIEWS_PERMISSIONS} from '@settings/_lib/permissions/settings.inviews.permissions';
import {IKbListCardItem} from '@bloovo/web-core/ui';

const InviewsTargetProfileCard = ({
	item,
	onClickDeleteButton,
	onClickEditButton
}: {
	item: IInviewsTargetProfile;
	onClickDeleteButton: ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}) => Promise<void>;
	onClickEditButton: ({item}: {item: IKbListCardItem}) => void;
}): ReactNode => {
	const t = useTranslations('inviews');
	const locale = useLocale();

	return (
		<KbListSecondaryCard
			t={t}
			key={item._id}
			allowedUserTypes={[]}
			item={{
				...item,
				canDeleted: !item.deleted && !item?.is_ai_technical,
				canRestore: item.deleted,
				canEdit: !item.is_ai_technical
			}}
			subTitle={t('created_on', {
				date: formatDate({
					dateString: item?.created_at,
					locale
				})
			})}
			requiredPermissions={{
				add:
					SETTINGS_INVIEWS_PERMISSIONS.canAddInviewTargetProfiles()
						.requiredPermissions || [],
				edit:
					SETTINGS_INVIEWS_PERMISSIONS.canEditInviewTargetProfiles()
						.requiredPermissions || [],
				deleteRestore:
					SETTINGS_INVIEWS_PERMISSIONS.canDeleteInviewTargetProfiles()
						.requiredPermissions || []
			}}
			onClickDeleteButton={onClickDeleteButton}
			onClickEditButton={onClickEditButton}
			actionsModalSchema={{
				type: 'danger',
				closeLabel: t('close')
			}}
		/>
	);
};

export default InviewsTargetProfileCard;
