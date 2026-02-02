import {Box, Group, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IOrgUnitDetailDisplayProps} from '@settings/_lib/models/org-structure/org-structure.interface';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {miscColorsArray} from '@bloovo/web-core/theme';
import {ReactNode} from 'react';

const OrgUnitDetailDisplay = ({
	labelKey,
	details,
	isApproversDisplay = false
}: IOrgUnitDetailDisplayProps): ReactNode => {
	const t = useTranslations('org_structure_settings');

	const renderDetails = () => {
		if (!details || (Array.isArray(details) && !details.length)) {
			return (
				<Text size="sm" c={miscColorsArray[5]}>
					{t(`no_${labelKey}`)}
				</Text>
			);
		}

		return (
			<Group gap="xs">
				{Array.isArray(details) &&
					details.map((detail, index) => {
						let label = detail;
						if (typeof detail === 'object') {
							if (isApproversDisplay && detail.admins) {
								label = detail.admins.map((admin: IAdminUserData) => admin.full_name).join(', ');
							} else {
								label = detail.full_name || detail.name || detail;
							}
						}

						return (
							<Box
								key={detail?._id || index}
								px="sm"
								py="xs"
								bg="#1f1f1f1a"
								bdrs="sm"
								fz="sm"
								className="org-unit-detail-bubble"
							>
								{label}
							</Box>
						);
					})}
			</Group>
		);
	};

	return (
		<Stack gap="xs">
			<Text size="sm" c={miscColorsArray[5]} fw={500}>
				{t(labelKey)}:
			</Text>
			{renderDetails()}
		</Stack>
	);
};

export default OrgUnitDetailDisplay;
