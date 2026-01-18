import {InputError, SimpleGrid, Stack} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getOrgStructureLevelSchema} from '@settings/_lib/utils/org-structure/org-structure-schema';
import {useTranslations} from 'next-intl';
import {FieldArrayWithId} from 'react-hook-form';
import {IOrgStructureFormData} from '@settings/_lib/models/org-structure/org-structure.interface';
import {ReactNode} from 'react';

const OrgStructureLevelsList = ({
	fields,
	activeTab
}: {
	fields: FieldArrayWithId<IOrgStructureFormData, 'levels', 'id'>[];
	activeTab: string;
}): ReactNode => {
	const t = useTranslations('org_structure_settings');

	return (
		<SimpleGrid cols={{base: 1, xs: 2, md: 3}}>
			{fields.map((field, index) => {
				const schema = getOrgStructureLevelSchema({
					t,
					index,
					lang: activeTab
				});

				return (
					<Stack key={field.id} gap="xs">
						<KbInputsRenderer inputSchema={schema} />
						<InputError id="levels" />
					</Stack>
				);
			})}
		</SimpleGrid>
	);
};

export default OrgStructureLevelsList;
