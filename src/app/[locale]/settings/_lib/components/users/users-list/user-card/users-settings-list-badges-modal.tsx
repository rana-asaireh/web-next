import React from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useTranslations} from 'next-intl';
import {MODAL_TYPE, TypeModal} from '@bloovo/web-core/ui';
import {Flex} from '@mantine/core';
import UsersSettingsListBadgeItem from './users-settings-list-badge-item';
import {IUserBadgeItem} from '@settings/_lib/models/settings.users.interface';

const UsersSettingsListBadgesModal = ({
	opened,
	onClose,
	setOpened,
	title,
	data,
	getChipTitle
}: {
	opened: boolean;
	onClose: () => void;
	setOpened: (opened: boolean) => void;
	title: string;
	data: IUserBadgeItem[];
	getChipTitle: (chipData: IUserBadgeItem) => string;
}): React.ReactElement => {
	const t = useTranslations('settings_users_list');

	return (
		<KbModal
			modalSchema={{
				title: title,
				size: 'md',
				closeIcon: true,
				type: MODAL_TYPE.INFO as TypeModal,
				closeLabel: t('close')
			}}
			opened={opened}
			setOpened={setOpened}
			allowedUserTypes={[]}
			onCloseModal={onClose}
		>
			<Flex gap="xs" w="100%" wrap="wrap">
				{data.map((item) => (
					<UsersSettingsListBadgeItem
						key={item.id}
						item={item}
						getChipTitle={getChipTitle}
					/>
				))}
			</Flex>
		</KbModal>
	);
};

export default UsersSettingsListBadgesModal;
