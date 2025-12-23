import {Center, Popover, PopoverDropdown, PopoverTarget, Text} from '@mantine/core';
import {IconQuestionMark} from '@tabler/icons-react';
import {getDataTranslation} from '@bloovo/web-core/utils';
import {ITranslatedEntity, TranslationDetails} from '@bloovo/web-core/ui';
import {useLocale} from 'next-intl';
import {IRole} from '@users/_lib/models/user-data.interface';

const UserListBadgeDescription = ({badgeItem}: {badgeItem: IRole}): React.ReactNode => {
	const locale = useLocale();

	return (
		<Popover withArrow radius="xs" position="top-end" width="260px">
			<PopoverTarget>
				<Center w="14" h="14" bg="primary" bdrs="7">
					<IconQuestionMark color="white" stroke={3} size={12} />
				</Center>
			</PopoverTarget>
			<PopoverDropdown>
				<Text fz="xs">
					{getDataTranslation({
						field: badgeItem as ITranslatedEntity,
						locale,
						defaultValue: '',
						translationName: 'description' as keyof TranslationDetails
					})}
				</Text>
			</PopoverDropdown>
		</Popover>
	);
};

export default UserListBadgeDescription;
