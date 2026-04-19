import {formatDate} from '@bloovo/web-core/utils';
import {KbButton, KbCardActionButton, KbTruncatedText} from '@bloovo/web-core/ui';
import {IconPaperclip, IconPencilMinus, IconTrash} from '@tabler/icons-react';
import {Flex, Grid} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import React from 'react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {FILES_ROUTES} from '@files/_lib/constants/routes.constants';
import {ICertificateCardProps} from '@users/_lib/models/user.interface';
import {miscColors} from '@theme/_lib/utils/theme.constant';

export const CertificateCard = ({
	certificateItem,
	removeCertificate,
	handleUpdateCertificate,
	index
}: ICertificateCardProps): React.ReactElement => {
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const t = useTranslations('users_list');
	const {certificate, institute_name, start_date, document} = certificateItem;
	const documentRoute = getRouteWithLocale({route: `${FILES_ROUTES.VIEW}?fileKey=${document}`});
	const handleViewDocument = () => {
		window.open(documentRoute, '_blank', 'noopener,noreferrer');
	};

	return (
		<Grid.Col
			span={{
				base: 12,
				md: 6
			}}
		>
			<Flex justify="space-between" bg={miscColors[10]} mt="md" p="md">
				<Flex direction="column" gap="sm">
					<KbTruncatedText
						tooltipText={`${certificate} ${t('certificate')}`}
						textSchema={{
							c: 'misc.5'
						}}
					>
						{certificate} {t('certificate')}
					</KbTruncatedText>
					<KbTruncatedText
						tooltipText={`${institute_name} ${t('institute')}`}
						textSchema={{
							c: 'misc.4'
						}}
					>
						{institute_name} {t('institute')}
					</KbTruncatedText>
					{start_date && (
						<KbTruncatedText
							tooltipText={`${t('start_date')} : ${formatDate({
								dateString: start_date || '',
								locale
							})} `}
							textSchema={{
								c: 'misc.4'
							}}
						>
							{t('start_date')} :
							{formatDate({
								dateString: start_date || '',
								locale
							})}
						</KbTruncatedText>
					)}
					<KbButton
						schema={{
							leftSection: <IconPaperclip size={20} stroke={2} />,
							label: t('attachment'),
							variant: 'light'
						}}
						onClick={handleViewDocument}
					/>
				</Flex>
				<Flex direction="column" gap="sm">
					<KbCardActionButton
						color={LAYOUT_COLORS.HEADING}
						icon={IconPencilMinus}
						onClick={() => {
							handleUpdateCertificate({
								index,
								data: certificateItem
							});
						}}
					/>

					<KbCardActionButton
						color={LAYOUT_COLORS.DANGER_COLOR}
						icon={IconTrash}
						onClick={() => {
							removeCertificate();
						}}
					/>
				</Flex>
			</Flex>
		</Grid.Col>
	);
};
