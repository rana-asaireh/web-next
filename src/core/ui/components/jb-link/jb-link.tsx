'use client';

import React from 'react';
import Link from 'next/link';
import {IJbLink} from './models/jb-link.interface';
import {Anchor} from '@mantine/core';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {CURSOR_TYPES} from '@core/constants/general';

const JbLink: React.FC<IJbLink> = ({
	href,
	children,
	as,
	replace,
	scroll,
	shallow,
	passHref,
	prefetch,
	locale,
	color,
	underline = 'never',
	styleProps,
	target = '_self',
	direction,
	cursor = CURSOR_TYPES.POINTER,
	requiredPermissions,
	allowedUserTypes
}) => {
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	return !requiredPermissions ||
		isAllowedUserTypeToPerformAction({
			userTypes: allowedUserTypes as string[]
		}) ||
		hasPermission({
			requiredPermissions: requiredPermissions as string[]
		}) ? (
			<Anchor
				href={href}
				as={as}
				replace={replace}
				scroll={scroll}
				shallow={shallow}
				passHref={passHref}
				prefetch={prefetch}
				locale={locale}
				c={color}
				component={Link}
				underline={underline}
				target={target}
				dir={direction}
				style={{cursor}}
				{...styleProps}
			>
				{children}
			</Anchor>
		) : null;
};

export default JbLink;
