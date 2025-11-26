'use client';

import {Flex} from '@mantine/core';
import {
	IKbListSecondaryCardActions,
	KbListSecondaryCardActions,
	KbTruncatedText
} from '@bloovo/web-core/ui';

export const CountryCustomLookupItem = ({
	item,
	withActions = true,
	requiredPermissions,
	allowedUserTypes,
	title,
	selected = false,
	actionsModalSchema,
	t,
	onClickDeleteButton,
	onClickEditButton,
	hasPermission,
	isAllowedUserTypeToPerformAction
}: IKbListSecondaryCardActions & {selected?: boolean}): React.ReactNode => {
	return (
		<Flex
			bg={selected ? 'primary.1' : 'transparent'}
			px="md"
			py="sm"
			align="center"
			justify="space-between"
			mih="53px"
			style={{cursor: 'pointer'}}
		>
			<KbTruncatedText textSchema={{fw: 500, size: 'sm', h: '100%'}}>
				{title}
			</KbTruncatedText>

			{withActions && (
				<KbListSecondaryCardActions
					requiredPermissions={requiredPermissions}
					item={item}
					itemTitle={title}
					t={t}
					allowedUserTypes={allowedUserTypes}
					actionsModalSchema={actionsModalSchema}
					onClickDeleteButton={onClickDeleteButton}
					onClickEditButton={onClickEditButton}
					hasPermission={hasPermission}
					isAllowedUserTypeToPerformAction={
						isAllowedUserTypeToPerformAction
					}
				/>
			)}
		</Flex>
	);
};
