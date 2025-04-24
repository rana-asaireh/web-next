import {AnchorProps} from '@mantine/core';
import {LinkProps} from 'next/link';
import {
	LinkCursor,
	LinkTarget
} from '@core/ui/components/jb-link/models/jb-link.type';
import {Direction} from '@core/ui/components/models/input-base.type';

export interface IJbLink extends LinkProps {
	underline?: 'always' | 'hover' | 'never';
	color?: string;
	children?: React.ReactNode;
	styleProps?: AnchorProps;
	target?: LinkTarget;
	fullWidth?: boolean;
	direction?: Direction;
	cursor?: LinkCursor;
	requiredPermissions?: string[];
	allowedUserTypes?: string[];
}
