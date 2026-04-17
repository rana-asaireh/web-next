import type {ElementType, ReactNode} from 'react';

export interface KbAnalyticsCardProps {
	value: ReactNode;
	label: ReactNode;
	icon?: ElementType;
	iconPosition?: 'left' | 'right';
	iconSize?: number | string;
	iconColor?: string;
	bg?: string;
	isLoading?: boolean;
	withIconCircled?: boolean;
	p?: string | number;
	radius?: string | number;
	withBorder?: boolean;
	shadow?: string;
}
