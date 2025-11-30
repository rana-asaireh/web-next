import {Box, Divider, Flex} from '@mantine/core';
import {useLocale} from 'next-intl';
import React from 'react';
import {
	KbImage,
	KbListPrimaryCard,
	KbListSecondaryCardActions,
	KbTruncatedText
} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {IKbOfferCard} from '@settings/(main-layout-with-side-navigation)/offer-settings/_lib/model/offer-card.interface';

export const OfferCard = ({
	item,
	requiredPermissions,
	allowedUserTypes = [],
	title,
	subTitle,
	titleSchema,
	subTitleSchema,
	withBorder = true,
	withActions = true,
	background = '#fff',
	imageSrc,
	actionsModalSchema,
	wrapperRadius = 'lg',
	withTooltip = true,
	t,
	onClickDeleteButton,
	onClickEditButton,
	onClickPreviewButton
}: Omit<
	IKbOfferCard,
	'hasPermission' | 'isAllowedUserTypeToPerformAction' | 'allowedUserTypes'
> & {allowedUserTypes?: string[]}): React.ReactNode => {
	const locale = useLocale();
	const itemTitle = title || getFieldTranslation({locale, field: item});
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const primaryCardSchema = {
		shadow: 'sm',
		w: '100%',
		bg: background,
		radius: wrapperRadius,
		withBorder,
		p: 0
	};

	return (
		<KbListPrimaryCard schema={primaryCardSchema}>
			<Flex
				direction="column"
				justify={imageSrc ? 'space-between' : 'center'}
				align={imageSrc ? 'space-between' : 'center'}
				w="100%"
				h="100%"
				gap="sm"
			>
				{imageSrc && (
					<Box w="100%" h="100%" mih="max-content">
						<KbImage
							schema={{
								src: imageSrc,
								radius: 'md',
								fit: 'contain',
								alt: itemTitle || 'item-image',
								mih: 'max-content'
							}}
						/>
					</Box>
				)}
				<Divider />
				<Box p="md" pb={0}>
					{itemTitle && (
						<KbTruncatedText
							tooltipText={withTooltip ? itemTitle : undefined}
							textSchema={{
								size: 'sm',
								fw: 600,
								...titleSchema
							}}
						>
							{itemTitle}
						</KbTruncatedText>
					)}
					{subTitle && (
						<KbTruncatedText
							tooltipText={
								withTooltip ? (subTitle as string) : undefined
							}
							textSchema={{
								size: 'xs',
								mt: 2,
								...subTitleSchema
							}}
						>
							{subTitle}
						</KbTruncatedText>
					)}
				</Box>
				{withActions && (
					<Flex justify="flex-start" align="center" gap="xs" p="md">
						<KbListSecondaryCardActions
							requiredPermissions={requiredPermissions}
							item={item}
							itemTitle={itemTitle}
							t={t}
							actionsModalSchema={actionsModalSchema}
							allowedUserTypes={allowedUserTypes}
							onClickDeleteButton={onClickDeleteButton}
							onClickEditButton={onClickEditButton}
							onClickPreviewButton={onClickPreviewButton}
							hasPermission={hasPermission}
							isAllowedUserTypeToPerformAction={
								isAllowedUserTypeToPerformAction
							}
						/>
					</Flex>
				)}
			</Flex>
		</KbListPrimaryCard>
	);
};
