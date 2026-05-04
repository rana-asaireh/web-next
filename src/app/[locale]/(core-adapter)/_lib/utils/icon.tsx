import type {IconProps} from '@tabler/icons-react';
import type {TablerIcon} from '@core-adapter/_lib/model/tabler-icon.type';

export const iconWithColor = (IconComponent: TablerIcon, color: string): TablerIcon =>
	((props: IconProps) => <IconComponent {...props} color={color} />) as unknown as TablerIcon;
