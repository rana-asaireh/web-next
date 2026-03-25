import {formatDate} from '@bloovo/web-core/utils';
import {KbButton, KbCardActionButton} from '@bloovo/web-core/ui';
import {IconPaperclip, IconPencilMinus, IconTrash} from '@tabler/icons-react';
import {Flex, Grid, Text} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import React from 'react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ICertificateCardProps} from '@agency/_lib/models/agency-shared-jobs.interface';

export const CertificateCard = ({
	certificateItem,
	removeCertificate,
	handleUpdateCertificate,
	index
}: ICertificateCardProps): React.ReactElement => {
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const t = useTranslations('agency');
	const {certificate, institute_name, start_date} = certificateItem;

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
					<Text c="misc.4">
						{t('start_date')} :{' '}
						{formatDate({
							dateString: start_date || '',
							locale
						})}
					</Text>
					<KbButton
						schema={{
							type: 'button',
							label: t('attachment'),
							variant: 'light',
							fullWidth: false,
							leftSection: <IconPaperclip />
						}}
					/>
				</Flex>
				<Flex direction="column" gap="sm">
					{/*<KbProtected {...SETTINGS_OFFERS_PERMISSIONS.canUpdateSalaryRangeSettings()}>*/}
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
					{/*</KbProtected>*/}
					{/*<KbProtected {...SETTINGS_OFFERS_PERMISSIONS.canDeleteSalaryRangeSettings()}>*/}
					<KbCardActionButton
						color={LAYOUT_COLORS.DANGER_COLOR}
						icon={IconTrash}
						onClick={() => {
							removeCertificate();
						}}
					/>
					{/*</KbProtected>*/}
				</Flex>
			</Flex>
		</Grid.Col>
	);
};
