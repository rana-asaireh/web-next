import {IKbListSecondaryCardActions, KbListSecondaryCard as KbListSecondaryCardCore} from '@bloovo/web-core/ui';
import React from 'react';
import {KbModalFooter} from '../kb-modal/kb-modal-footer';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {useTranslations} from 'next-intl';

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
 *   iconImageSrc="/path/to/icon.png"
 *   withTooltip={true}
 *   background="white"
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
 * @param {string} [props.withTooltip] - Tooltip text for the card title
 * @param {string} [props.iconImageSrc] - Image source for the card icon
 * @param {string} [props.actionsModalSchema] - Schema for the actions modal
 * @param {Function} props.t - Translation function for internationalization
 * @param {Function} [props.onClickDeleteButton] - Callback function when delete button is clicked
 * @param {Function} [props.onClickEditButton] - Callback function when edit button is clicked
 * @param {Object} [props.titleSchema] - Schema for customizing the title text style
 * @param {Object} [props.subTitleSchema] - Schema for customizing the subtitle text style
 * @param {ReactNode} [props.extraActions] - Additional action components to render on the card
 *
 * @returns {React.ReactElement} The rendered KbListSecondaryCard component
 */
export const KbListSecondaryCard = ({
	item,
	icon,
	requiredPermissions,
	allowedUserTypes = [],
	title,
	subTitle,
	actionsModalSchema,
	withTooltip = true,
	iconImageSrc,
	background,
	t,
	onClickDeleteButton,
	onClickEditButton,
	titleSchema,
	subTitleSchema,
	extraActions
}: Omit<IKbListSecondaryCardActions, 'hasPermission' | 'isAllowedUserTypeToPerformAction' | 'allowedUserTypes'> & {
	allowedUserTypes?: string[];
}): React.ReactElement => {
	const {hasPermission, isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();
	const tLabels = useTranslations('core');

	return (
		<KbListSecondaryCardCore
			item={item}
			icon={icon}
			titleSchema={{size: 'md', fz: 'md', fw: 'bold', ...titleSchema}}
			subTitleSchema={{c: 'misc.4', ...subTitleSchema}}
			requiredPermissions={requiredPermissions}
			allowedUserTypes={allowedUserTypes}
			title={title}
			subTitle={subTitle}
			withBorder={false}
			withTooltip={withTooltip}
			iconImageSrc={iconImageSrc}
			background={background}
			extraActions={extraActions}
			actionsModalSchema={{
				...actionsModalSchema,
				footer: (modalProps) => (
					<KbModalFooter
						{...modalProps}
						modalSchema={{
							submitLabel: tLabels('confirm'),
							closeLabel: tLabels('close'),
							type: 'danger',
							...actionsModalSchema
						}}
					/>
				),
				size: 'md',
				titleSize: 'lg'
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
