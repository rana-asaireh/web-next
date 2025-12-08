import {Flex} from '@mantine/core';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {IconChartLine, IconPencilMinus, IconTrash} from '@tabler/icons-react';
import {ISalaryRangeActions} from '@settings/_lib/models/offer-settings/salary-range.interface';
import {ADMIN_SETTINGS_PERMISSIONS} from '@settings/_lib/permissions/settings.permissions';

export const SalaryRangeAction = ({
	item,
	deleteSalaryRange,
	editSalaryRange,
	positionSalaryRange
}: ISalaryRangeActions): React.ReactElement => {
	return (
		<Flex gap="sm">
			<KbProtected {...ADMIN_SETTINGS_PERMISSIONS.canUpdateSalaryRangeSettings()}>
				<KbCardActionButton
					color={LAYOUT_COLORS.HEADING}
					icon={IconChartLine}
					onClick={() => {
						positionSalaryRange({item});
					}}
				/>
			</KbProtected>
			<KbProtected {...ADMIN_SETTINGS_PERMISSIONS.canUpdateSalaryRangeSettings()}>
				<KbCardActionButton
					color={LAYOUT_COLORS.HEADING}
					icon={IconPencilMinus}
					onClick={() => {
						editSalaryRange({item});
					}}
				/>
			</KbProtected>
			<KbProtected {...ADMIN_SETTINGS_PERMISSIONS.canDeleteSalaryRangeSettings()}>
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
