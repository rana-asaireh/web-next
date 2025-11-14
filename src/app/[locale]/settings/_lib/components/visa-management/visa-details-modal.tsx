'use client';

import {Stack, Flex, useMantineTheme, Center, Grid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IconWorld} from '@tabler/icons-react';
import {IVisaDetailsModalProps} from '@settings/_lib/models/visa-management.interface';
import VisaManagementItemText from './visa-management-item-text';
import {getVisaDetailsSchema} from '@settings/_lib/utils/visa-management-schema';
import {useLocale} from 'next-intl';
import {VISA_MANAGEMENT_PERMISSIONS} from '@settings/_lib/permissions/settings.visa-management.permissions';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {MODAL_TYPE, TypeModal} from '@bloovo/web-core/ui';

const VisaDetailsModal = ({
	opened,
	onClose,
	visaItem,
	setOpened
}: IVisaDetailsModalProps): React.ReactNode => {
	const t = useTranslations('visa_management');
	const theme = useMantineTheme();
	const locale = useLocale();
	const {visaDetailsFirstSection, visaDetailsSecondSection} =
		getVisaDetailsSchema({t, visaItem, locale});

	return (
		<KbModal
			modalSchema={{
				title: t('visa_details'),
				size: 'md',
				closeIcon: true,
				type: MODAL_TYPE.INFO as TypeModal,
				closeLabel: t('close')
			}}
			opened={opened}
			setOpened={setOpened}
			allowedUserTypes={
				VISA_MANAGEMENT_PERMISSIONS.canViewVisaManagementSettingsDetails()
					.allowedUserTypes ?? []
			}
			onCloseModal={onClose}
		>
			<Grid gutter="md" align="stretch">
				<Grid.Col span={6}>
					<Stack gap="0">
						{visaDetailsFirstSection.map(
							({label, value}, index) => (
								<VisaManagementItemText
									key={index}
									label={label}
									value={value}
									isVertical={true}
								/>
							)
						)}
					</Stack>
				</Grid.Col>

				<Grid.Col span={6}>
					<Flex h="100%" justify="flex-end" align="center">
						<Center bg="primary.1" w={123} h={125} bdrs="md">
							<IconWorld
								size={80}
								color={theme.colors.primary[5]}
							/>
						</Center>
					</Flex>
				</Grid.Col>
			</Grid>
			<Flex>
				<Stack gap="0" w="100%">
					{visaDetailsSecondSection.map(({label, value}, index) => (
						<VisaManagementItemText
							key={index}
							label={label}
							value={value}
							isVertical={true}
						/>
					))}
				</Stack>
			</Flex>
		</KbModal>
	);
};

export default VisaDetailsModal;
