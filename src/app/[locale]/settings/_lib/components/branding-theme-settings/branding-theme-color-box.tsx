'use client';

import {
	Box,
	Flex,
	Popover,
	PopoverDropdown,
	PopoverTarget,
	Stack,
	Text,
	Title
} from '@mantine/core';
import {KbInputsRenderer, KbListPrimaryCard} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import React, {ReactNode} from 'react';
import {useBrandingThemeColorBox} from '@settings/_lib/hooks/use-branding-theme-color-box';
import {IBrandingThemeColorBoxProps} from '@settings/_lib/models/branding-theme.interface';
import {INPUT_TYPE} from '@bloovo/web-core/constants';

/**
 * A component to display and pick a color for the theme settings.
 * @param {IBrandingThemeColorBoxProps} props - Component props.
 * @returns {ReactNode} The rendered component.
 */
const BrandingThemeColorBox = ({
	name,
	title,
	description
}: IBrandingThemeColorBoxProps): ReactNode => {
	const {value, popoverOpened, setPopoverOpened, toggleColorPicker} =
		useBrandingThemeColorBox({name});

	return (
		<KbListPrimaryCard schema={{shadow: 'none', p: 'md', radius: 'lg'}}>
			<Flex justify="space-between" wrap="nowrap" gap="lg">
				<Stack gap="xs">
					<Title order={6}>{title}</Title>
					<Text size="sm" c={LAYOUT_COLORS.SUB_HEADING} fs="italic">
						{description}
					</Text>
					<Text size="md" mt="md" c={LAYOUT_COLORS.SUB_HEADING}>
						{value}
					</Text>
				</Stack>

				<Popover
					opened={popoverOpened}
					onChange={setPopoverOpened}
					position="bottom-end"
					withArrow
					shadow="md"
				>
					<PopoverTarget>
						<Box
							miw="67px"
							h="100px"
							bdrs="md"
							bg={value}
							bd="1px solid var(--mantine-color-gray-3)"
							onClick={toggleColorPicker}
							className="cursor-pointer"
						/>
					</PopoverTarget>
					<PopoverDropdown onMouseDown={(e) => e.stopPropagation()}>
						<KbInputsRenderer
							inputSchema={{
								inputType: INPUT_TYPE.COLOR_PICKER,
								name,
								label: title,
								size: 'lg'
							}}
						/>
					</PopoverDropdown>
				</Popover>
			</Flex>
		</KbListPrimaryCard>
	);
};

export default BrandingThemeColorBox;
