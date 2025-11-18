import React from 'react';
import {Flex, useMantineTheme} from '@mantine/core';
import {IconDots} from '@tabler/icons-react';
import {useDisclosure} from '@mantine/hooks';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useTranslations} from 'next-intl';
import {MODAL_TYPE, TypeModal} from '@bloovo/web-core/ui';
import {KbBadge} from '@core-adapter/_lib/components/kb-badge/kb-badge';
import {IUsersListMoreButtonProps} from '@users/_lib/models/users-list.interface';
import {useUsersListCardBadges} from '@users/_lib/hooks/users-list/use-users-list-card-badges';

const IUsersListMoreButton = ({
	title,
	data
}: IUsersListMoreButtonProps): React.ReactElement => {
	const t = useTranslations('users_list');
	const theme = useMantineTheme();
	const {getChipTitle} = useUsersListCardBadges({data});
	const [opened, {open, close}] = useDisclosure(false);

	return (
		<>
			<KbModal
				modalSchema={{
					title: title,
					size: 'md',
					type: MODAL_TYPE.INFO as TypeModal,
					closeLabel: t('close')
				}}
				opened={opened}
				setOpened={(value) => (value ? open() : close())}
				allowedUserTypes={[]}
				onCloseModal={close}
			>
				<Flex gap="sm" w="100%" wrap="wrap">
					{data.map((item) => (
						<KbBadge
							key={item.id}
							title={getChipTitle(item)}
							px="md"
							miw="auto"
							type="primary"
						/>
					))}
				</Flex>
			</KbModal>
			<KbBadge
				type="primary"
				px="xs"
				miw="25%"
				clickable={true}
				onClick={open}
			>
				<IconDots color={theme.colors.primary[6]} size={20} />
			</KbBadge>
		</>
	);
};

export default IUsersListMoreButton;
