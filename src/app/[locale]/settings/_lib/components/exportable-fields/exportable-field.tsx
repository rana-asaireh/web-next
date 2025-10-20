import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {Card, Flex, Group, Text} from '@mantine/core';
import {IExportableField} from '@settings/_lib/models/exportable-fields.interface';
import {getExportableFieldSchema} from '@settings/_lib/utils/exportable-fields';
import {useLocale, useTranslations} from 'next-intl';
import {ReactNode} from 'react';

const ExportableField = ({field}: {field: IExportableField}): ReactNode => {
	const t = useTranslations('exportable_fields');
	const locale = useLocale();
	const {_id, name, is_exportable, extra, index} = field || {};
	const exportableFieldSchema = getExportableFieldSchema({
		fieldId: _id
	});
	const isExportableField = is_exportable ?? false;
	const fieldName = extra ? name : getFieldTranslation({field, locale});

	return (
		<Card radius="sm" px="lg">
			<Flex align="center">
				<Group gap="sm">
					<KbInputsRenderer inputSchema={exportableFieldSchema} />
					{isExportableField && <Text>{index}</Text>}
				</Group>
				<Text px={isExportableField ? 'lg' : 'sm'}>
					{fieldName}
					{extra && (
						<sup
							style={{
								color: 'var(--mantine-color-info-2)',
								fontSize: '10px'
							}}
						>
							* {t('extra_field')}
						</sup>
					)}
				</Text>
				{/* TODO: add drag and move buttons in another pr */}
			</Flex>
		</Card>
	);
};

export default ExportableField;
