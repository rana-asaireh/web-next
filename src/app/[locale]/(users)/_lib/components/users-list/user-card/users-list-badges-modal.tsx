import React from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useTranslations} from 'next-intl';
import {MODAL_TYPE, TypeModal} from '@bloovo/web-core/ui';
import {Flex} from '@mantine/core';
import UsersListBadgeItem from './users-list-badge-item';
import {IUsersListBadgesModalProps} from '@settings/_lib/models/settings.users.interface';

const UsersListBadgesModal = ({
	opened,
	onClose,
	setOpened,
	title,
	data,
	getChipTitle
}: IUsersListBadgesModalProps): React.ReactElement => {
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
			<Flex gap="sm" w="100%" wrap="wrap">
				{data.map((item) => (
					<UsersListBadgeItem
						key={item.id}
						item={item}
						getChipTitle={getChipTitle}
						isRenderedInModal={true}
					/>
				))}
			</Flex>
		</KbModal>
	);
};

export default UsersListBadgesModal;
