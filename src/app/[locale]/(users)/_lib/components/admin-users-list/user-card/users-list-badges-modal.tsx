import React from 'react';
import {Box, Flex, useMantineTheme} from '@mantine/core';
import {IconDots} from '@tabler/icons-react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useTranslations} from 'next-intl';
import {MODAL_TYPE, TypeModal} from '@bloovo/web-core/ui';
import {KbBadge} from '@core-adapter/_lib/components/kb-badge/kb-badge';
import {IUsersListMoreButtonProps} from '@users/_lib/models/users-list.interface';
import {useUsersListCardBadges} from '@users/_lib/hooks/users-list/use-users-list-card-badges';

const UsersListMoreButton = ({
	title,
	data
}: IUsersListMoreButtonProps): React.ReactElement => {
	const t = useTranslations('users_list');
	const theme = useMantineTheme();
	const {
		getChipTitle,
		openViewDetails,
		closeViewDetails,
		showViewDetailsModal
	} = useUsersListCardBadges({data});

	return (
		<>
			<KbModal
				modalSchema={{
					title: title,
					size: 'md',
					type: MODAL_TYPE.INFO as TypeModal,
					closeLabel: t('close')
				}}
				opened={showViewDetailsModal}
				setOpened={openViewDetails}
				allowedUserTypes={[]}
				onCloseModal={closeViewDetails}
			>
				<Flex gap="sm" w="100%" wrap="wrap">
					{data.map((item) => (
						<Box
							key={item._id}
							maw="100%"
							style={{
								flexGrow: 1
							}}
						>
							<KbBadge
								title={getChipTitle(item)}
								type="primary"
								w="100%"
							/>
						</Box>
					))}
				</Flex>
			</KbModal>
			<KbBadge type="primary" miw="25%" onClick={openViewDetails}>
				<IconDots color={theme.colors.primary[6]} size={20} />
			</KbBadge>
		</>
	);
};

export default UsersListMoreButton;
