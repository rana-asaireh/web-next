import {
	IKbListSecondaryCardActions,
	KbListSecondaryCard as KbListSecondaryCardCore
} from '@bloovo/web-core/ui';
import {TextProps, TitleProps} from '@mantine/core';
import React from 'react';
import {useScreen} from '@bloovo/web-core/hooks';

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
 * @param {Function} props.t - Translation function for internationalization
 * @param {Function} [props.onClickDeleteButton] - Callback function when delete button is clicked
 * @param {Function} [props.onClickEditButton] - Callback function when edit button is clicked
 * @param {Function} props.hasPermission - Function to check if user has specific permissions
 * @param {Function} props.isAllowedUserTypeToPerformAction - Function to check if user type is allowed to perform actions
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
	t,
	onClickDeleteButton,
	onClickEditButton,
	hasPermission,
	isAllowedUserTypeToPerformAction
}: IKbListSecondaryCardActions): React.ReactElement => {
	const {isLargeScreen} = useScreen();
	const titleSchema: TitleProps = {
		size: 'md',
		maw: isLargeScreen ? '60%' : '100%'
	};

	const subTitleSchema: TextProps = {
		color: 'misc.4',
		maw: isLargeScreen ? '60%' : '100%'
	};

	return (
		<KbListSecondaryCardCore
			item={item}
			icon={icon}
			titleSchema={titleSchema}
			subTitleSchema={subTitleSchema}
			requiredPermissions={requiredPermissions}
			allowedUserTypes={allowedUserTypes}
			title={title}
			subTitle={subTitle}
			withBorder={false}
			t={t}
			onClickDeleteButton={onClickDeleteButton}
			onClickEditButton={onClickEditButton}
			hasPermission={hasPermission}
			isAllowedUserTypeToPerformAction={isAllowedUserTypeToPerformAction}
		/>
	);
};
