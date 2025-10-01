import {
	IKbListSecondaryCardActions,
	KbListSecondaryCard as KbListSecondaryCardCore
} from '@bloovo/web-core/ui';
import {TextProps, TitleProps} from '@mantine/core';
import React from 'react';
import {KbModalFooter} from '../kb-modal/kb-modal-footer';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';

/**
 * KbListSecondaryCard component renders a secondary card for knowledge base list items.
 * This component wraps the core KbListSecondaryCard component with custom styling and configuration.
 *
 * @component
 * @example
 * ```tsx
 * <KbListSecondaryCard
 *   item={kbItem}
 *   icon={<IconDocument />}
 *   title="Knowledge Base Item"
 *   subTitle="Additional information"
 *   actionsModalSchema={modalSchema}
 *   t={translateFunction}
 *   onClickEditButton={handleEdit}
 *   onClickDeleteButton={handleDelete}
 *   hasPermission={hasEditPermission}
 *   isAllowedUserTypeToPerformAction={isUserAllowed}
 *   requiredPermissions={['edit', 'delete']}
 *   allowedUserTypes={['admin', 'editor']}
 * />
 * ```
 *
 * @param {IKbListSecondaryCardActions} props - The component props
 * @param {IKbListCardItem} props.item - The knowledge base item data object
 * @param {ReactNode} props.icon - Icon component to display on the card
 * @param {string[]} [props.requiredPermissions] - Array of required permissions for actions
 * @param {string[]} [props.allowedUserTypes] - Array of allowed user types for actions
 * @param {string} props.title - Primary title text for the card
 * @param {string} [props.subTitle] - Secondary subtitle text for the card
 * @param {string} [props.actionsModalSchema] - Schema for the actions modal
 * @param {Function} props.t - Translation function for internationalization
 * @param {Function} [props.onClickDeleteButton] - Callback function when delete button is clicked
 * @param {Function} [props.onClickEditButton] - Callback function when edit button is clicked
 *
 * @returns {React.ReactElement} The rendered KbListSecondaryCard component
 */
export const KbListSecondaryCard = ({
	item,
	icon,
	requiredPermissions,
	allowedUserTypes,
	title,
	subTitle,
	actionsModalSchema,
	t,
	onClickDeleteButton,
	onClickEditButton,
	titleSchema,
	subTitleSchema
}: Omit<
	IKbListSecondaryCardActions,
	'hasPermission' | 'isAllowedUserTypeToPerformAction'
>): React.ReactElement => {
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const defaultTitleSchema: TitleProps = {
		...titleSchema,
		size: 'md'
	};
	const defaultSubTitleSchema: TextProps = {
		...subTitleSchema,
		c: 'misc.4'
	};

	return (
		<KbListSecondaryCardCore
			item={item}
			icon={icon}
			titleSchema={defaultTitleSchema}
			subTitleSchema={defaultSubTitleSchema}
			requiredPermissions={requiredPermissions}
			allowedUserTypes={allowedUserTypes}
			title={title}
			subTitle={subTitle}
			withBorder={false}
			actionsModalSchema={{
				...actionsModalSchema,
				footer: (modalProps) => (
					<KbModalFooter
						{...modalProps}
						modalSchema={{...actionsModalSchema}}
					/>
				),
				size: 'md'
			}}
			t={t}
			onClickDeleteButton={onClickDeleteButton}
			onClickEditButton={onClickEditButton}
			hasPermission={hasPermission}
			isAllowedUserTypeToPerformAction={isAllowedUserTypeToPerformAction}
			wrapperRadius="lg"
		/>
	);
};
