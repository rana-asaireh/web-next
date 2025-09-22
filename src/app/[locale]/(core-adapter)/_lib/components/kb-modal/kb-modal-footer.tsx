'use client';

import React from 'react';
import {Flex} from '@mantine/core';
import {IModalProps, KbButton} from '@bloovo/web-core/ui';
import {
	getCloseButtonProps,
	getSubmitButtonProps
} from '@bloovo/web-core/utils';
import {useTranslations} from 'next-intl';
import KbProtected from '../kb-protected/kb-protected';

export const KbModalFooter = (
	modalProps: IModalProps & {footerChildren?: React.ReactNode}
): React.ReactNode => {
	const t = useTranslations('core');

	const {
		modalSchema,
		footerChildren,
		isModalFooterDisabled,
		requiredPermissions,
		allowedUserTypes,
		onCloseModal,
		onSubmitClick,
		isAllowedUserTypeToPerformAction,
		hasPermission
	} = modalProps;

	const closeButtonProps = getCloseButtonProps({
		modalSchema,
		t,
		isModalFooterDisabled
	});
	const submitButtonProps = getSubmitButtonProps({
		modalSchema,
		t,
		isModalFooterDisabled
	});

	const SubmitButton = (
		<KbButton
			schema={{
				...submitButtonProps,
				radius: 'md'
			}}
			onClick={onSubmitClick}
		/>
	);

	return (
		<Flex
			justify="flex-end"
			gap="sm"
			w="calc(100% + (2 * var(--mantine-spacing-lg)))"
			m="calc(-1 * var(--mantine-spacing-lg))"
			px="lg"
			py="md"
			bg="misc.1"
			mt="md"
		>
			{footerChildren}
			<KbButton
				schema={{
					...closeButtonProps,
					radius: 'md',
					variant: 'light'
				}}
				onClick={onCloseModal}
			/>
			{hasPermission && isAllowedUserTypeToPerformAction ? (
				<KbProtected
					requiredPermissions={requiredPermissions}
					allowedUserTypes={allowedUserTypes}
				>
					{SubmitButton}
				</KbProtected>
			) : (
				<>{SubmitButton}</>
			)}
		</Flex>
	);
};
