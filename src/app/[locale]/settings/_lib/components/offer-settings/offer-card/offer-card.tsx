import {Box, Divider, Flex, Text} from '@mantine/core';
import {useLocale} from 'next-intl';
import React from 'react';
import {KbCardActionButton, KbImage, KbListPrimaryCard, KbTruncatedText} from '@bloovo/web-core/ui';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import {IOfferCard} from '@settings/_lib/models/offer-card.interface';
import OfferLetter from '@public/images/offer-letter.png';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {useDisclosure} from '@mantine/hooks';
import {PreviewContentModal} from '@settings/_lib/components/offer-settings/preview-modal/preview-content-modal';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconEye} from '@tabler/icons-react';

export const OfferCard = ({
	item,
	requiredPermissions,
	t,
	onClickDeleteButton,
	onClickEditButton
}: IOfferCard): React.ReactNode => {
	const locale = useLocale();
	const itemTitle = getFieldTranslation({locale, field: item});
	const primaryCardSchema = {
		shadow: 'sm',
		w: '100%',
		bg: '#fff',
		radius: 'lg',
		withBorder: true,
		p: 0
	};
	const subTitle = formatDate({dateString: item.created_at, locale});
	const [isPreviewModalContentOpened, {open: openPreviewModalContent, close: closePreviewModalContent}] =
		useDisclosure(false);

	return (
		<KbListPrimaryCard schema={primaryCardSchema}>
			<Flex
				direction="column"
				justify={OfferLetter?.src ? 'space-between' : 'center'}
				align={OfferLetter?.src ? 'space-between' : 'center'}
				w="100%"
				h="100%"
				gap="sm"
			>
				{OfferLetter?.src && (
					<Box w="100%" h="100%" mih="max-content">
						<KbImage
							schema={{
								src: OfferLetter,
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
								fw: 500,
								c: 'misc'
							}}
						>
							{itemTitle}
						</KbTruncatedText>
					)}
					{subTitle && (
						<Flex gap="xs" c="misc">
							<Text c={'misc.4'}>{t('created_on')}</Text>
							<KbTruncatedText
								tooltipText={(subTitle as string) || ''}
								textSchema={{
									size: 'sm',
									mt: 2
								}}
							>
								{subTitle}
							</KbTruncatedText>
						</Flex>
					)}
				</Box>
				<Flex justify="flex-start" align="center" gap="xs" p="md">
					<KbListSecondaryCardActions
						requiredPermissions={requiredPermissions}
						item={item}
						itemTitle={itemTitle}
						t={t}
						onClickDeleteButton={onClickDeleteButton}
						onClickEditButton={onClickEditButton}
						extraActions={
							<KbCardActionButton
								color={LAYOUT_COLORS.HEADING}
								icon={IconEye}
								onClick={openPreviewModalContent}
								tooltipTitle="View"
							/>
						}
					/>
				</Flex>
			</Flex>
			<PreviewContentModal
				previewContent={item.content}
				previewDocName={item.name}
				closePreviewModalContent={closePreviewModalContent}
				isPreviewModalContentOpened={isPreviewModalContentOpened}
			/>
		</KbListPrimaryCard>
	);
};
