import React from 'react';
import type {Icon, IconProps} from '@tabler/icons-react';
import type {TablerIcon} from '@core-adapter/_lib/model/tabler-icon.type';

export const withColor = (IconComponent: TablerIcon, color: string): TablerIcon =>
	React.forwardRef<Icon, IconProps>((props, ref) => <IconComponent {...props} ref={ref} color={color} />);
