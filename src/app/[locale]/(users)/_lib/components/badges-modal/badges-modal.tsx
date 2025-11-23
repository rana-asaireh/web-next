import React from 'react';
import {Box, Flex, useMantineTheme} from '@mantine/core';
import {IconDots} from '@tabler/icons-react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {MODAL_TYPE, TypeModal} from '@bloovo/web-core/ui';
import {KbBadge} from '@core-adapter/_lib/components/kb-badge/kb-badge';
import {useBadges} from '@users/_lib/hooks/use-badge';
import {IBadgesModalProps} from '@users/_lib/models/user-data.interface';

const BadgesModal = ({
	title,
	data,
	isClickable,
	t
}: IBadgesModalProps): React.ReactElement => {
	const theme = useMantineTheme();
	const {
		getChipTitle,
		openViewDetails,
		closeViewDetails,
		showViewDetailsModal,
		handleRedirectToRoleView
	} = useBadges({data});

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
					{data.map((badgeData) => (
						<Box
							key={badgeData._id}
							maw="100%"
							style={{
								flexGrow: 1
							}}
						>
							<KbBadge
								title={getChipTitle(badgeData)}
								type="primary"
								w="100%"
								onClick={
									isClickable && handleRedirectToRoleView
										? () =>
											handleRedirectToRoleView(
												badgeData
											)
										: undefined
								}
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

export default BadgesModal;
