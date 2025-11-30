import {Box, Divider, Flex, Text} from '@mantine/core';
import {useLocale} from 'next-intl';
import React from 'react';
import {
	KbImage,
	KbListPrimaryCard,
	KbListSecondaryCardActions,
	KbTruncatedText
} from '@bloovo/web-core/ui';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {IOfferCard} from '@settings/(main-layout-with-side-navigation)/offer-settings/_lib/model/offer-card.interface';
import OfferLetter from '@public/images/offer-letter.png';

export const OfferCard = ({
	item,
	requiredPermissions,
	allowedUserTypes = [],
	t,
	onClickDeleteButton,
	onClickEditButton,
	onClickPreviewButton
}: IOfferCard): React.ReactNode => {
	const locale = useLocale();
	const itemTitle = getFieldTranslation({locale, field: item});
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const primaryCardSchema = {
		shadow: 'sm',
		w: '100%',
		bg: '#fff',
		radius: 'lg',
		withBorder: true,
		p: 0
	};
	const {src} = OfferLetter;
	const subTitle = formatDate({dateString: item.created_at, locale});

	return (
		<KbListPrimaryCard schema={primaryCardSchema}>
			<Flex
				direction="column"
				justify={src ? 'space-between' : 'center'}
				align={src ? 'space-between' : 'center'}
				w="100%"
				h="100%"
				gap="sm"
			>
				{src && (
					<Box w="100%" h="100%" mih="max-content">
						<KbImage
							schema={{
								src,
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
							tooltipText={itemTitle || undefined}
							textSchema={{
								size: 'md',
								fw: 500
							}}
						>
							{itemTitle}
						</KbTruncatedText>
					)}
					{subTitle && (
						<KbTruncatedText
							tooltipText={(subTitle as string) || ''}
							textSchema={{
								size: 'sm',
								mt: 2
							}}
						>
							<Flex gap="xs">
								<Text c={'misc.4'}>{t('created_on')}</Text>
								{subTitle}
							</Flex>
						</KbTruncatedText>
					)}
				</Box>
				<Flex justify="flex-start" align="center" gap="xs" p="md">
					<KbListSecondaryCardActions
						requiredPermissions={requiredPermissions}
						item={item}
						itemTitle={itemTitle}
						t={t}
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
			</Flex>
		</KbListPrimaryCard>
	);
};
