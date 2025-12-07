import {Flex} from '@mantine/core';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {IconChartLine, IconPencilMinus, IconTrash} from '@tabler/icons-react';
import {ISalaryRangeActions} from '@settings/_lib/models/offer-settings/salary-range.interface';

export const SalaryRangeAction = ({
	item,
	deleteSalaryRange,
	editSalaryRange,
	positionSalaryRange
}: ISalaryRangeActions): React.ReactElement => {
	return (
		<Flex gap="sm">
			<KbProtected {...SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettings()}>
				<KbCardActionButton
					color={LAYOUT_COLORS.HEADING}
					icon={IconChartLine}
					onClick={() => {
						positionSalaryRange({item});
					}}
				/>
			</KbProtected>
			<KbProtected {...SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettings()}>
				<KbCardActionButton
					color={LAYOUT_COLORS.HEADING}
					icon={IconPencilMinus}
					onClick={() => {
						editSalaryRange({item});
					}}
				/>
			</KbProtected>
			<KbProtected {...SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettings()}>
				<KbCardActionButton
					color={LAYOUT_COLORS.DANGER_COLOR}
					icon={IconTrash}
					onClick={() => {
						deleteSalaryRange({item});
					}}
				/>
			</KbProtected>
		</Flex>
	);
};
