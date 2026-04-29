import {Box, Group, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IOrgUnitDetailDisplayProps} from '@settings/_lib/models/org-structure/org-structure.interface';
import {miscColorsArray} from '@bloovo/web-core/theme';
import {ReactNode} from 'react';
import {isNullable} from '@bloovo/web-core/utils';
import {formatOrgUnitApprovers} from '@settings/_lib/utils/org-structure/org-structure';

const OrgUnitDetailDisplay = ({
	labelKey,
	details,
	isApproversDisplay = false
}: IOrgUnitDetailDisplayProps): ReactNode => {
	const t = useTranslations('org_structure_settings');

	const NoApproversMessage = () => {
		if (isNullable({value: details})) {
			return (
				<Text size="sm" c="#6c757d">
					{t(`no_${labelKey}`)}
				</Text>
			);
		}

		return (
			<Group gap="sm">
				{Array.isArray(details) &&
					details.map((detail, index) => {
						const labels = formatOrgUnitApprovers({detail, isApproversDisplay});

						return labels.map((label, labelIndex) => (
							<Box
								key={`${detail?._id || index}-${labelIndex}`}
								px="sm"
								py="xs"
								bg="#1f1f1f1a"
								bdrs="sm"
								fz="sm"
								className="org-unit-detail-bubble"
							>
								{label}
							</Box>
						));
					})}
			</Group>
		);
	};

	return (
		<Stack gap="xs">
			<Text size="sm" c={miscColorsArray[5]} fw={500}>
				{t(labelKey)}:
			</Text>
			{NoApproversMessage()}
		</Stack>
	);
};

export default OrgUnitDetailDisplay;
