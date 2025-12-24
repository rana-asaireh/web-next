import {Popover, PopoverDropdown, PopoverTarget, Text, useMantineTheme} from '@mantine/core';
import {IconHelpCircleFilled} from '@tabler/icons-react';
import {getDataTranslation} from '@bloovo/web-core/utils';
import {ITranslatedEntity, TranslationDetails} from '@bloovo/web-core/ui';
import {useLocale} from 'next-intl';
import {IRole} from '@users/_lib/models/user-data.interface';

const UserListBadgeDescription = ({badgeItem}: {badgeItem: IRole}): React.ReactNode => {
	const locale = useLocale();
	const theme = useMantineTheme();

	return (
		<Popover withArrow radius="xs" position="top-end" width="260px">
			<PopoverTarget>
				<IconHelpCircleFilled color={theme.colors.primary[5]} size={18} />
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
