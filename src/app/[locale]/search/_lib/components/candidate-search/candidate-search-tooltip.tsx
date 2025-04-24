import {Popover, PopoverDropdown, Text, PopoverTarget} from '@mantine/core';
import {IconHelpCircleFilled} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';

const CandidateSearchTooltip = (): React.ReactElement => {
	const t = useTranslations('candidate');

	return (
		<Popover withArrow radius="xs" position="top-end" width="260px">
			<PopoverTarget>
				<IconHelpCircleFilled
					size={20}
					color="var(--mantine-color-gray-3)"
				/>
			</PopoverTarget>
			<PopoverDropdown>
				<Text fz="xs">{t('search_tooltip')}</Text>
			</PopoverDropdown>
		</Popover>
	);
};

export default CandidateSearchTooltip;
