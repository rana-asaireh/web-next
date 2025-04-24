import React, {useEffect, useState} from 'react';
import {Flex, Stack, Text, Title} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {hiringProcessStatusColor} from '@jobs/_lib/utils/hiring-process/hiring-process';
import {IOffer} from '@jobs/_lib/models/hiring-process/offer.interface';
import {getStreamableFileUrl, previewFile} from '@/core/utils/files';
import {HIRING_PROCESS_STATUS} from '@jobs/_lib/constants/hiring-process';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import JbLabelValuePreview from '@/core/ui/components/jb-label-value-preview/jb-label-value-preview';
import {DATE_TIME_FORMAT} from '@/core/utils/time';

const OfferStatusListItem = ({
	offer,
	viewButtonLabel
}: {
	offer: IOffer;
	viewButtonLabel: string;
}): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const coreTranslation = useTranslations('core');
	const locale = useLocale();
	const [fileUrl, setFileUrl] = useState<string | undefined>();
	const offerStatus = offer?.status?.name?.toLowerCase();
	const isOfferActive = offer?.active;
	const offerCreationDate = DATE_TIME_FORMAT({
		date: offer?.createdAt,
		locale,
		isUTC: true,
		t: coreTranslation
	});
	const isOfferRejected =
		offerStatus == HIRING_PROCESS_STATUS.REJECTED && offer?.reason;

	// Fetch the file URL when the component mounts or when the offer changes
	const fetchFileUrl = () => {
		if (offer?.offerFile || offer?.signedOfferFile) {
			const url = getStreamableFileUrl({
				id:
					offerStatus == HIRING_PROCESS_STATUS.ACCEPTED
						? offer?.signedOfferFile._id
						: offer?.offerFile._id
			});
			setFileUrl(url);
		}
	};

	useEffect(() => {
		if (offer?.offerFile) {
			fetchFileUrl();
		}
	}, [offer?.offerFile]);

	return (
		<Stack>
			<Flex justify="space-between">
				<Title order={6} fz="md">
					{t('offer_details')}
				</Title>
				{/* TODO: TO be moved to shared component when needed in other places in future */}
				<Text
					fz="sm"
					fw={600}
					c={
						isOfferActive
							? LAYOUT_COLORS.SUCCESS_COLOR
							: LAYOUT_COLORS.DANGER_COLOR
					}
				>
					{offer?.active ? t('active') : t('in_active')}
				</Text>
			</Flex>
			<Flex
				direction={{base: 'column', sm: 'row'}}
				justify="space-between"
			>
				<Stack gap="sm">
					<JbLabelValuePreview
						label={`${t('date_time')}:`}
						value={offerCreationDate}
					/>
					{offer?.status && (
						<JbLabelValuePreview label={`${t('offer_status')}:`}>
							<Text
								fz="sm"
								fw={500}
								c={hiringProcessStatusColor({
									status: offerStatus
								})}
							>
								{t(offerStatus)}
							</Text>
							{isOfferRejected && (
								<Text c={LAYOUT_COLORS.SUB_HEADING} fz="sm">
									{offer?.reason}
								</Text>
							)}
						</JbLabelValuePreview>
					)}
				</Stack>
				<Flex align="end">
					<JbButton
						schema={{
							fullWidth: false,
							variant: 'linkOutline',
							label: viewButtonLabel,
							size: 'sm',
							disabled: !fileUrl
						}}
						onClick={() =>
							previewFile({fileUrl: fileUrl as string})
						}
					/>
				</Flex>
			</Flex>
		</Stack>
	);
};

export default OfferStatusListItem;
