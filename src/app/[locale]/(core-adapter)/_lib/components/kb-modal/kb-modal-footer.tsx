'use client';

import React from 'react';
import {Flex} from '@mantine/core';
import {
	IKbModalSchema,
	IModalProps,
	KbButton,
	MODAL_TYPE
} from '@bloovo/web-core/ui';
import {
	getCloseButtonProps,
	getSubmitButtonProps
} from '@bloovo/web-core/utils';
import {useTranslations} from 'next-intl';
import KbProtected from '../kb-protected/kb-protected';

export const KbModalFooter = (
	modalProps: Partial<IModalProps> & {
		additionalFooterChildren?: React.ReactNode;
		isSubmitButtonDisabled?: boolean;
	}
): React.ReactNode => {
	const t = useTranslations('core');

	const {
		modalSchema,
		additionalFooterChildren,
		isModalFooterDisabled,
		requiredPermissions,
		allowedUserTypes,
		onCloseModal,
		onSubmitClick,
		isAllowedUserTypeToPerformAction,
		hasPermission,
		isSubmitButtonDisabled
	} = modalProps || {};
	const closeButtonProps = getCloseButtonProps({
		modalSchema: modalSchema as IKbModalSchema,
		t,
		isModalFooterDisabled
	});
	const submitButtonProps = getSubmitButtonProps({
		modalSchema: modalSchema as IKbModalSchema,
		t,
		isModalFooterDisabled
	});
	const {type} = modalSchema as IKbModalSchema;
	const isInfoTypeModal = type === MODAL_TYPE.INFO;
	const SubmitButton = (
		<KbButton
			schema={{
				...submitButtonProps,
				radius: 'md',
				disabled:
					isSubmitButtonDisabled !== undefined
						? isSubmitButtonDisabled
						: submitButtonProps.disabled
			}}
			onClick={onSubmitClick}
			onMouseDown={(e) => {
				e.preventDefault();
			}}
		/>
	);

	return (
		<Flex
			justify="flex-end"
			gap="sm"
			w="100%"
			px="calc(var(--mantine-spacing-lg) + var(--mantine-spacing-xs))"
			py="calc(var(--mantine-spacing-md) + var(--mantine-spacing-xs))"
			bg="misc.1"
		>
			{additionalFooterChildren}
			<KbButton
				schema={{
					...closeButtonProps,
					radius: 'md',
					variant: 'light'
				}}
				onClick={onCloseModal}
				onMouseDown={(e) => {
					e.preventDefault();
				}}
			/>
			{!isInfoTypeModal &&
				(hasPermission && isAllowedUserTypeToPerformAction ? (
					<KbProtected
						requiredPermissions={requiredPermissions}
						allowedUserTypes={allowedUserTypes}
					>
						{SubmitButton}
					</KbProtected>
				) : (
					<>{SubmitButton}</>
				))}
		</Flex>
	);
};
