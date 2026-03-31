import {ReactNode} from 'react';
import {Flex, Text, MantineColor, MantineStyleProps, Group} from '@mantine/core';
import {useLocale} from 'next-intl';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';

export interface KbLabelValueProps {
	/** The label text to display */
	label: string;
	/** The value to display (can be string or ReactNode for complex content) */
	value: ReactNode;
	/** Whether to show a colon after the label. Defaults to true */
	showColon?: boolean;
	/** Prefix to display before the value (e.g., '#') */
	valuePrefix?: string;
	/** Color for the value text. Defaults to 'primary' */
	valueColor?: MantineColor;
	/** Font size for both label and value. Defaults to '13px' */
	fontSize?: string;
	/** Text transform for the value */
	valueTextTransform?: MantineStyleProps['tt'];
	/** Additional className for the container */
	className?: string;
}

/**
 * KbLabelValue component displays a label-value pair in a horizontal flex layout.
 * Commonly used for displaying metadata like IDs, dates, and other key-value information.
 *
 * @example
 * // Basic usage
 * <KbLabelValue label="Application ID" value="12345" />
 *
 * @example
 * // With prefix and custom color
 * <KbLabelValue label="Reference" value="ABC123" valuePrefix="#" valueColor="blue" />
 *
 * @example
 * // With text transform
 * <KbLabelValue label="Status" value="pending" valueTextTransform="capitalize" />
 */
export const KbLabelValue = ({
	label,
	value,
	showColon = true,
	valuePrefix = '',
	valueColor = 'primary',
	fontSize = '13px',
	valueTextTransform,
	className
}: KbLabelValueProps): ReactNode => {
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;

	return (
		<Group align="center" gap="xs" className={className}>
			{label && (
				<Text fz={fontSize}>
					{label}
					{showColon ? ':' : ''}
				</Text>
			)}
			{value && (
				<Flex align={locale === 'AR' ? 'revert' : 'flex-start'}>
					<Text fz={fontSize} c={valueColor} tt={valueTextTransform}>
						{valuePrefix}
					</Text>
					<Text fz={fontSize} c={valueColor} tt={valueTextTransform}>
						{value}
					</Text>
				</Flex>
			)}
		</Group>
	);
};

export default KbLabelValue;
