'use client';

import {
	Box,
	ColorPicker,
	Flex,
	Popover,
	PopoverDropdown,
	PopoverTarget,
	Stack,
	Text,
	Title
} from '@mantine/core';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import React, {ReactNode} from 'react';
import type {IThemeColorBoxProps} from '@settings/_lib/models/theme';
import {useThemeColorBox} from '@settings/_lib/hooks/use-theme-color-box';

/**
 * A component to display and pick a color for the theme settings.
 * @param {IThemeColorBoxProps} props - Component props.
 * @returns {ReactNode} The rendered component.
 */
const ThemeColorBox = ({
	name,
	title,
	description
}: IThemeColorBoxProps): ReactNode => {
	const {
		value,
		popoverOpened,
		setPopoverOpened,
		onColorChange,
		toggleColorPicker
	} = useThemeColorBox({name});

	return (
		<KbListPrimaryCard schema={{shadow: 'none', p: 'md'}}>
			<Flex justify="space-between" wrap="wrap" rowGap="lg">
				<Stack gap="xs">
					<Title order={6}>{title}</Title>
					<Text size="sm" c={LAYOUT_COLORS.SUB_HEADING} fs="italic">
						{description}
					</Text>
					<Text size="sm" c={LAYOUT_COLORS.SUB_HEADING}>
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
							w={{base: '20%', sm: '79px'}}
							h="100px"
							bdrs="md"
							bg={value}
							bd="1px solid var(--mantine-color-gray-3)"
							onClick={toggleColorPicker}
							style={{
								cursor: 'pointer'
							}}
						/>
					</PopoverTarget>
					<PopoverDropdown>
						<ColorPicker
							format="hex"
							value={value || ''}
							onChange={onColorChange}
							withPicker={true}
						/>
					</PopoverDropdown>
				</Popover>
			</Flex>
		</KbListPrimaryCard>
	);
};

export default ThemeColorBox;
