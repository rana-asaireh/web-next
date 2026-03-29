import {formatDate} from '@bloovo/web-core/utils';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {IconPaperclip, IconPencilMinus, IconTrash} from '@tabler/icons-react';
import {Flex, Grid, Text} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import React from 'react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ICertificateCardProps} from '@agency/_lib/models/agency-shared-jobs.interface';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {FILES_ROUTES} from '@files/_lib/constants/routes.constants';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

export const CertificateCard = ({
	certificateItem,
	removeCertificate,
	handleUpdateCertificate,
	index
}: ICertificateCardProps): React.ReactElement => {
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const t = useTranslations('agency');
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
			<Flex justify="space-between" bg="#f6f7fb" mt="md" p="md">
				<Flex direction="column" gap="sm">
					<Text c="misc.5">
						{certificate} {t('certificate')}
					</Text>
					<Text c="misc.4">
						{institute_name} {t('institute')}
					</Text>
					{start_date && (
						<Text c="misc.4">
							{t('start_date')} :{' '}
							{formatDate({
								dateString: start_date || '',
								locale
							})}
						</Text>
					)}
					<KbLink href={documentRoute} target="_blank">
						<Flex variant="light" onClick={handleViewDocument}>
							<IconPaperclip size={20} stroke={2} />
							{t('attachment')}
						</Flex>
					</KbLink>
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
