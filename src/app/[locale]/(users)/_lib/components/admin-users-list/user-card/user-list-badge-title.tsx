import {Center, Flex, Popover, PopoverDropdown, PopoverTarget, Text} from '@mantine/core';
import {IconQuestionMark} from '@tabler/icons-react';
import {useBadges} from '@users/_lib/hooks/use-badge';
import {getDataTranslation} from '@bloovo/web-core/utils';
import {ITranslatedEntity, KbTruncatedText, TranslationDetails} from '@bloovo/web-core/ui';
import {useLocale} from 'next-intl';
import {IRole} from '@users/_lib/models/user-data.interface';

const UserListBadgeTitle = ({badgeItem}: {badgeItem: IRole}): React.ReactNode => {
	const locale = useLocale();
	const {fixed} = badgeItem;
	const {getChipTitle} = useBadges({
		data: [badgeItem]
	});

	return (
		<Flex align="center" gap="sm">
			<KbTruncatedText
				textSchema={{
					size: 'sm',
					c: 'primary',
					fw: 500,
					maw: '65'
				}}
				tooltipText={getChipTitle(badgeItem)}
			>
				{getChipTitle(badgeItem)}
			</KbTruncatedText>

			{fixed && (
				<Popover withArrow radius="xs" position="top-end" width="260px">
					<PopoverTarget>
						<Center w="14" h="14" bg="black" bdrs="7" className="cursor-pointer">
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
			)}
		</Flex>
	);
};

export default UserListBadgeTitle;
