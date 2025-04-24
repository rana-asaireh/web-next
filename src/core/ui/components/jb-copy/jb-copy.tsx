'use client';

import {Button, CopyButton, MantineSize, Text} from '@mantine/core';
import {ReactNode, useState} from 'react';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {useTranslations} from 'next-intl';
import {IconCircleCheckFilled, IconCopy} from '@tabler/icons-react';
import classes from './styles/jb-copy.module.css';

const JbCopy = ({
	variable,
	size = 'lg',
	fullWidth = false,
	align = 'left',
	radius = 0
}: {
	variable: string;
	size?: MantineSize;
	fullWidth?: boolean;
	align?: 'left' | 'center' | 'right';
	radius?: number;
}): ReactNode => {
	const t = useTranslations('core');
	const [isHovered, setIsHovered] = useState(false);

	return (
		<CopyButton value={variable}>
			{({copied, copy}) => (
				<Button
					mih={45}
					onClick={copy}
					onMouseEnter={() => setIsHovered(true)}
					onMouseLeave={() => setIsHovered(false)}
					fullWidth={fullWidth}
					size={size}
					variant={copied ? 'filled' : 'linkCopy'}
					radius={radius}
					color={
						copied
							? LAYOUT_COLORS.SUCCESS_COLOR
							: LAYOUT_COLORS.INFO_HEADING
					}
					leftSection={
						copied ? (
							<IconCircleCheckFilled size={18} />
						) : isHovered ? (
							<IconCopy size={18} />
						) : null
					}
					classNames={{
						inner: classes.inner,
						label: copied || isHovered ? '' : classes.label
					}}
				>
					<Text w="100%" ta={copied || isHovered ? 'center' : align}>
						{copied
							? t('copied')
							: isHovered
								? t('copy')
								: variable}
					</Text>
				</Button>
			)}
		</CopyButton>
	);
};

export default JbCopy;
